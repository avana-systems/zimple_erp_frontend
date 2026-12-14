import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { getApiErrorCode } from "@/lib/api/getApiErrorCode";
import { API_BASE_URL, API_TIMEOUT_MS, BUSINESS_REQUIRED_CODE } from "./apiConstants";
import { bindFirstBusiness } from "./bindFirstBusiness";
import { businessMissing } from "./businessMissing";
import { isAuthFreeUrl } from "./isAuthFreeUrl";
import { renewAccessToken } from "./renewAccessToken";
import { sessionExpiry } from "./sessionExpiry";
import { toApiError } from "./toApiError";
import { tokenStorage } from "./tokenStorage";

/**
 * The one axios client for the NestJS backend. It:
 * 1. adds `Authorization: Bearer <access token>` to every request; after a page reload (no access token in
 *    memory yet) it first gets one with the saved refresh token, so the request doesn't fail with a 401,
 * 2. on a 401, swaps the refresh token for a new pair once and retries the request,
 * 3. on a 403 BUSINESS_REQUIRED (token not bound to a business), opens the first business once and retries;
 *    with no business at all it sends the person to Business Registration,
 * 4. turns every failure into an ApiError (see apiError.ts).
 */
export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean; _businessBound?: boolean };

axiosInstance.interceptors.request.use(async (config) => {
  let token = tokenStorage.getAccessToken();
  // Page was reloaded: the access token (memory only) is gone but the refresh token is saved.
  if (!token && tokenStorage.getRefreshToken() && !isAuthFreeUrl(config.url)) {
    // If this fails, send the request without a token; the 401 handler below then ends the session.
    token = await renewAccessToken().catch(() => null);
  }
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosInstance.interceptors.response.use(undefined, async (error: AxiosError) => {
  const config = error.config as RetriableConfig | undefined;
  const code = getApiErrorCode((error.response?.data as { details?: unknown } | undefined)?.details);
  if (error.response?.status === 403 && code === BUSINESS_REQUIRED_CODE && config && !config._businessBound) {
    config._businessBound = true;
    const token = await bindFirstBusiness(axiosInstance).catch(() => undefined);
    // null: the account has no business at all, so registration has to happen first.
    if (token === null) businessMissing.notify();
    if (!token) return Promise.reject(toApiError(error));
    config.headers.Authorization = `Bearer ${token}`;
    return axiosInstance(config);
  }
  if (error.response?.status !== 401 || !config || config._retried || isAuthFreeUrl(config.url)) {
    return Promise.reject(toApiError(error));
  }

  config._retried = true;
  try {
    const token = await renewAccessToken();
    config.headers.Authorization = `Bearer ${token}`;
    return axiosInstance(config);
  } catch {
    tokenStorage.clear();
    sessionExpiry.notify();
    return Promise.reject(toApiError(error));
  }
});

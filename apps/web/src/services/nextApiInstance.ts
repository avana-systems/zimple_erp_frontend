import axios from "axios";
import { API_TIMEOUT_MS } from "./apiConstants";
import { toApiError } from "./toApiError";

/** Same-origin client for this app's own Next.js route handlers (e.g. /api/pincode). */
export const nextApiInstance = axios.create({ timeout: API_TIMEOUT_MS });
nextApiInstance.interceptors.response.use(undefined, (error) => Promise.reject(toApiError(error)));

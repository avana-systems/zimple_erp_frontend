import axios from "axios";
import { API_BASE_URL, API_ENDPOINTS, API_TIMEOUT_MS } from "./apiConstants";
import type { ApiSuccess, TokenPair } from "./apiTypes";
import { tokenStorage } from "./tokenStorage";

/** Swaps the saved refresh token for a new token pair and returns the new access token. */
export async function refreshAccessToken(): Promise<string> {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) throw new Error("No refresh token");
  // Plain axios (not axiosInstance), so a failed refresh can't loop back into its interceptor.
  const { data } = await axios.post<ApiSuccess<TokenPair>>(
    `${API_BASE_URL}${API_ENDPOINTS.auth.refresh}`,
    { refresh_token: refreshToken },
    { timeout: API_TIMEOUT_MS },
  );
  tokenStorage.save(data.data);
  return data.data.access_token;
}

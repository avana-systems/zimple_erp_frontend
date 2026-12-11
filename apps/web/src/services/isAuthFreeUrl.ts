import { AUTH_FREE_ENDPOINTS } from "./apiConstants";

/** Endpoints called without a login (sign-up, login, refresh), which never trigger a token refresh. */
export function isAuthFreeUrl(url: string | undefined): boolean {
  return AUTH_FREE_ENDPOINTS.includes(url ?? "");
}

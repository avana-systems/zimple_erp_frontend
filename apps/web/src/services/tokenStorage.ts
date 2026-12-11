import type { TokenPair } from "./apiTypes";

/**
 * Where the login tokens live.
 * - Access token (15 minutes): memory only, so it is gone when the tab closes.
 * - Refresh token: localStorage, so a reload can get a new access token without logging in again.
 * The backend returns tokens in the response body (no httpOnly cookie), so localStorage is the
 * practical option; move to a cookie if the backend adds one.
 */
const REFRESH_TOKEN_KEY = "zimple.refreshToken";

let accessToken: string | null = null;

export const tokenStorage = {
  getAccessToken: () => accessToken,

  getRefreshToken(): string | null {
    try {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  save(tokens: TokenPair) {
    accessToken = tokens.access_token;
    try {
      localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh_token);
    } catch {
      // Storage blocked: the session just won't survive a reload.
    }
  },

  clear() {
    accessToken = null;
    try {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch {
      // Nothing to clear.
    }
  },
};

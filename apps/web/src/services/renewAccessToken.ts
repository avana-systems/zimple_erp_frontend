import { refreshAccessToken } from "./refreshAccessToken";

/** One refresh at a time: requests that fail together all wait for the same new token. */
let refreshing: Promise<string> | null = null;

/** Shares one refresh between every request that needs it at the same time. */
export function renewAccessToken(): Promise<string> {
  refreshing ??= refreshAccessToken().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

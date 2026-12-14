import type { AxiosInstance } from "axios";
import { API_ENDPOINTS } from "./apiConstants";
import type { ApiSuccess, TokenPair } from "./apiTypes";
import { tokenStorage } from "./tokenStorage";
import { unwrap } from "./unwrap";

/** One switch at a time: requests that fail together all wait for the same new token. */
let binding: Promise<string | null> | null = null;

/**
 * The backend only binds a business at login when the account has exactly one. When a request says
 * BUSINESS_REQUIRED, open the account's first business (oldest), save its tokens and return the new
 * access token, or null when the account has no business yet.
 */
export function bindFirstBusiness(client: AxiosInstance): Promise<string | null> {
  binding ??= (async () => {
    const businesses = await unwrap(client.get<ApiSuccess<{ id: string }[]>>(API_ENDPOINTS.business.mine));
    if (!businesses.length) return null;
    const tokens = await unwrap(client.post<ApiSuccess<TokenPair>>(API_ENDPOINTS.business.switch, { business_id: businesses[0].id }));
    tokenStorage.save(tokens);
    return tokens.access_token;
  })().finally(() => {
    binding = null;
  });
  return binding;
}

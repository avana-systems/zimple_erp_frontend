import { API_BASE_URL } from "@/services/apiConstants";

/** An image url from the backend: local storage gives a path ("/api/v1/media/…") on the API server. */
export function toMediaUrl(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${new URL(API_BASE_URL).origin}${url}`;
}

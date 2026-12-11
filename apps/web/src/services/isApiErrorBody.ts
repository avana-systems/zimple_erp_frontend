import type { ApiErrorBody } from "./apiTypes";

/** True when a response body is the backend's error shape (AllExceptionsFilter). */
export function isApiErrorBody(value: unknown): value is ApiErrorBody {
  return typeof value === "object" && value !== null && (value as ApiErrorBody).success === false;
}

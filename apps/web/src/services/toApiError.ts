import axios from "axios";
import { ApiError } from "./apiError";
import { isApiErrorBody } from "./isApiErrorBody";

/** Turns anything axios throws into an ApiError with a readable message. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (axios.isAxiosError(error)) {
    const body = error.response?.data;
    if (isApiErrorBody(body)) return new ApiError(body.message, body.statusCode, body.details);
    if (error.response) return new ApiError(error.message, error.response.status);
    const timedOut = error.code === "ECONNABORTED";
    return new ApiError(timedOut ? "The server took too long to respond." : "Can't reach the server. Check your connection.", 0);
  }
  return new ApiError(error instanceof Error ? error.message : "Something went wrong.", 0);
}

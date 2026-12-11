import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { toApiError } from "@/services/toApiError";
import { getApiErrorCode } from "./getApiErrorCode";

/**
 * Shows a failed request on the form: under the matching field when the backend's error code
 * maps to one, otherwise in the form-level `root.server` message.
 */
export function applyApiError<T extends FieldValues>(error: unknown, setError: UseFormSetError<T>, fieldsByCode: Partial<Record<string, Path<T>>> = {}) {
  const apiError = toApiError(error);
  const code = getApiErrorCode(apiError.details);
  const field = code ? fieldsByCode[code] : undefined;

  if (field) {
    setError(field, { type: "server", message: apiError.message }, { shouldFocus: true });
    return;
  }

  // Validation failures list each problem in details as a string[].
  const extra = Array.isArray(apiError.details) ? apiError.details.filter((d) => typeof d === "string").join(" ") : "";
  setError("root.server", { type: "server", message: extra ? `${apiError.message}: ${extra}` : apiError.message });
}

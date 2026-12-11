/** The backend's machine-readable error code, e.g. { details: { code: "EMAIL_TAKEN" } } → "EMAIL_TAKEN". */
export function getApiErrorCode(details: unknown): string | undefined {
  if (typeof details === "object" && details !== null && "code" in details) {
    const { code } = details as { code: unknown };
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

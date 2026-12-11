/** The one error type services throw, so screens only handle one shape. */
export class ApiError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }

  /** No response at all: offline, server down, CORS or timeout. */
  get isNetworkError() {
    return this.status === 0;
  }
}

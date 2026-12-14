/** Every successful backend response is wrapped like this (TransformResponseInterceptor). */
export type ApiSuccess<T> = { success: true; data: T };

/** Every failed backend response looks like this (AllExceptionsFilter). */
export type ApiErrorBody = {
  success: false;
  statusCode: number;
  message: string;
  /** For validation failures, the list of field messages. */
  details?: unknown;
  path?: string;
  timestamp?: string;
};

/** Access and refresh tokens returned by login, verify-email, refresh and business registration. */
export type TokenPair = {
  access_token: string;
  refresh_token: string;
  token_type: "Bearer";
  /** Access token lifetime in seconds. */
  expires_in: number;
};

/** A page of a paginated list (GET … ?page=&pageSize=). */
export type Paginated<T> = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  data: T[];
};

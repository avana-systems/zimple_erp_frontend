/** Validation rules shared by the web app, the mobile apps and (later) the backend. */
export const PASSWORD_MIN_LENGTH = 8;
export const USERNAME_MIN_LENGTH = 3;
export const NAME_MIN_LENGTH = 2;

/** Indian mobile number: 10 digits starting 6–9 (spaces removed first). */
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const USERNAME_REGEX = /^[a-z0-9._]+$/i;

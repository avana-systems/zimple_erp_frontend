/** Validation rules shared by the web app, the mobile apps and (later) the backend. */
export const PASSWORD_MIN_LENGTH = 8;
export const USERNAME_MIN_LENGTH = 3;
export const NAME_MIN_LENGTH = 2;

/** Indian mobile number: 10 digits starting 6–9 (spaces removed first). */
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const USERNAME_REGEX = /^[a-z0-9._]+$/i;

export const BUSINESS_NAME_MIN_LENGTH = 2;
export const ADDRESS_MIN_LENGTH = 5;
export const CITY_MIN_LENGTH = 2;

/** GSTIN: 2-digit state code, 10-character PAN, entity number, 'Z', checksum. */
export const GSTIN_REGEX = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
/** PAN: 5 letters, 4 digits, 1 letter. */
export const PAN_REGEX = /^[A-Z]{5}\d{4}[A-Z]$/;
/** Indian pincode: 6 digits, not starting with 0. */
export const PINCODE_REGEX = /^[1-9]\d{5}$/;

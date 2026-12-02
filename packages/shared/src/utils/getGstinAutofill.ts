import { GSTIN_REGEX } from '../constants/validation';

/** PAN (digits 3–12) and state code (digits 1–2) read from a valid GSTIN, or null if it isn't valid. */
export function getGstinAutofill(gstin: string): { pan: string; stateCode: string } | null {
  const value = gstin.trim().toUpperCase();
  if (!GSTIN_REGEX.test(value)) return null;
  return { pan: value.slice(2, 12), stateCode: value.slice(0, 2) };
}

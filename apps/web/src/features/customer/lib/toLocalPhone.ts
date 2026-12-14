import { CUSTOMER_PHONE_PREFIX } from "@zimple/shared";

/** "+919810123456" → "9810123456" (the 10 digits typed after the +91 prefix). */
export function toLocalPhone(phone: string | null): string {
  if (!phone) return "";
  return phone.startsWith(CUSTOMER_PHONE_PREFIX) ? phone.slice(CUSTOMER_PHONE_PREFIX.length) : phone.replace(/\D/g, "").slice(-10);
}

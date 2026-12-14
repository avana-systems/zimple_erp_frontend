import { CUSTOMER_PHONE_PREFIX } from "@zimple/shared";
import { formatLocalPhone } from "./formatLocalPhone";
import { toLocalPhone } from "./toLocalPhone";

/** "+919810123456" → "+91 98101 23456". */
export function formatPhone(phone: string | null): string {
  const local = toLocalPhone(phone);
  return local.length === 10 ? `${CUSTOMER_PHONE_PREFIX} ${formatLocalPhone(local)}` : (phone ?? "");
}

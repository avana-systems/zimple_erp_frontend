import { CUSTOMER_EMAIL_REGEX, CUSTOMER_GSTIN_REGEX, CUSTOMER_PHONE_REGEX, CUSTOMER_TEXT, PINCODE_REGEX } from "@zimple/shared";
import type { CustomerForm } from "./customerFormTypes";

/** The first thing stopping a save, in screen order, or null when the form can be saved. */
export function getCustomerFormProblem(form: CustomerForm): string | null {
  const text = CUSTOMER_TEXT.required;
  const gstin = form.customer_gstin.trim().toUpperCase();
  if (!form.customer_name.trim()) return text.customer_name;
  if (!form.customer_location_id) return text.customer_location_id;
  if (form.customer_type === "b2b_wholesale" && !gstin) return text.customer_gstin;
  if (gstin && !CUSTOMER_GSTIN_REGEX.test(gstin)) return text.gstin_format;
  if (!CUSTOMER_PHONE_REGEX.test(form.customer_phone)) return text.customer_phone;
  if (!form.customer_is_whatsapp_same && !CUSTOMER_PHONE_REGEX.test(form.customer_whatsapp)) return text.customer_whatsapp;
  if (form.customer_email.trim() && !CUSTOMER_EMAIL_REGEX.test(form.customer_email.trim())) return text.customer_email;
  if (!form.customer_add1.trim()) return text.customer_add1;
  if (!PINCODE_REGEX.test(form.customer_pincode)) return text.customer_pincode;
  if (!form.customer_city.trim()) return text.customer_city;
  if (!gstin && !form.customer_state_code) return text.customer_state_code;
  if (form.customer_allow_credit && !(Number(form.customer_credit_limit) > 0)) return text.customer_credit_limit;
  return null;
}

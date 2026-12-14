import { CUSTOMER_PHONE_PREFIX } from "@zimple/shared";
import type { SaveCustomerRequest } from "@/services/customerService";
import type { CustomerForm } from "./customerFormTypes";

/** Empty text → left out, so the backend keeps its default / null. */
const optional = (value: string) => value.trim() || undefined;

/** The form as POST /customer-masters (and PATCH) expects it. A GSTIN sets the state, so the state is sent only without one. */
export function toSaveCustomerRequest(form: CustomerForm): SaveCustomerRequest {
  const gstin = form.customer_gstin.trim().toUpperCase();
  return {
    customer_type: form.customer_type,
    customer_name: form.customer_name.trim(),
    customer_contact_person: optional(form.customer_contact_person),
    customer_location_id: form.customer_location_id,
    customer_gstin: gstin || undefined,
    customer_phone: `${CUSTOMER_PHONE_PREFIX}${form.customer_phone}`,
    customer_is_whatsapp_same: form.customer_is_whatsapp_same,
    customer_whatsapp: form.customer_is_whatsapp_same ? undefined : `${CUSTOMER_PHONE_PREFIX}${form.customer_whatsapp}`,
    customer_email: optional(form.customer_email),
    customer_ebill_auto: form.customer_ebill_auto,
    customer_add1: form.customer_add1.trim(),
    customer_add2: optional(form.customer_add2),
    customer_pincode: form.customer_pincode,
    customer_city: form.customer_city.trim(),
    customer_district: optional(form.customer_district),
    customer_state_code: gstin ? undefined : form.customer_state_code,
    customer_allow_credit: form.customer_allow_credit,
    customer_credit_limit: form.customer_allow_credit ? Number(form.customer_credit_limit).toFixed(2) : undefined,
    customer_credit_days: Number(form.customer_credit_days) || 0,
    customer_birthdate: optional(form.customer_birthdate),
    customer_anniversary: optional(form.customer_anniversary),
    customer_tier: form.customer_tier,
  };
}

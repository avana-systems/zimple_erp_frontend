import type { Customer } from "@/services/customerService";
import type { CustomerForm } from "./customerFormTypes";
import { toLocalPhone } from "./toLocalPhone";

/** A saved customer as the form shows it. */
export function toCustomerForm(customer: Customer): CustomerForm {
  return {
    customer_type: customer.customer_type,
    customer_name: customer.customer_name,
    customer_contact_person: customer.customer_contact_person ?? "",
    customer_location_id: customer.customer_location_id ?? "",
    customer_gstin: customer.customer_gstin ?? "",
    customer_phone: toLocalPhone(customer.customer_phone),
    customer_is_whatsapp_same: customer.customer_is_whatsapp_same,
    customer_whatsapp: toLocalPhone(customer.customer_whatsapp),
    customer_email: customer.customer_email ?? "",
    customer_ebill_auto: customer.customer_ebill_auto,
    customer_add1: customer.customer_add1 ?? "",
    customer_add2: customer.customer_add2 ?? "",
    customer_pincode: customer.customer_pincode ?? "",
    customer_city: customer.customer_city ?? "",
    customer_district: customer.customer_district ?? "",
    customer_state_code: customer.customer_state_code ?? "",
    customer_allow_credit: customer.customer_allow_credit,
    customer_credit_limit: customer.customer_credit_limit ? String(Number(customer.customer_credit_limit)) : "",
    customer_credit_days: String(customer.customer_credit_days ?? 0),
    customer_birthdate: customer.customer_birthdate ?? "",
    customer_anniversary: customer.customer_anniversary ?? "",
    customer_tier: customer.customer_tier,
  };
}

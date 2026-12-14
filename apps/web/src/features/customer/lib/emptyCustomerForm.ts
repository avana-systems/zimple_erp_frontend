import type { CustomerForm } from "./customerFormTypes";

/** A blank New Customer form: B2B Wholesale, WhatsApp same as phone, cash only, Standard tier. */
export function emptyCustomerForm(): CustomerForm {
  return {
    customer_type: "b2b_wholesale",
    customer_name: "",
    customer_contact_person: "",
    customer_location_id: "",
    customer_gstin: "",
    customer_phone: "",
    customer_is_whatsapp_same: true,
    customer_whatsapp: "",
    customer_email: "",
    customer_ebill_auto: false,
    customer_add1: "",
    customer_add2: "",
    customer_pincode: "",
    customer_city: "",
    customer_district: "",
    customer_state_code: "",
    customer_allow_credit: false,
    customer_credit_limit: "",
    customer_credit_days: "0",
    customer_birthdate: "",
    customer_anniversary: "",
    customer_tier: "standard",
  };
}

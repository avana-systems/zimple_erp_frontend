import type { CustomerType } from "@/services/customerService";

/** The Create & Edit Customer form as typed. Text fields stay strings until saved; phones are the 10 local digits. */
export type CustomerForm = {
  customer_type: CustomerType;
  customer_name: string;
  customer_contact_person: string;
  customer_location_id: string;
  customer_gstin: string;
  customer_phone: string;
  customer_is_whatsapp_same: boolean;
  customer_whatsapp: string;
  customer_email: string;
  customer_ebill_auto: boolean;
  customer_add1: string;
  customer_add2: string;
  customer_pincode: string;
  customer_city: string;
  customer_district: string;
  customer_state_code: string;
  customer_allow_credit: boolean;
  customer_credit_limit: string;
  customer_credit_days: string;
  customer_birthdate: string;
  customer_anniversary: string;
  customer_tier: string;
};

export type CustomerFormPatch = Partial<CustomerForm>;

import type { ConstitutionOfBusiness, IndustryCategory, PosCounterRange, SetupBusinessValues } from "@zimple/shared";
import { SELECTED_PLAN } from "@zimple/shared";
import type { RegisterBusinessRequest } from "@/services/businessService";

/** The Business Registration form as the backend's POST /business-masters body. */
export function toRegisterBusinessRequest(values: SetupBusinessValues): RegisterBusinessRequest {
  return {
    plan_code: SELECTED_PLAN.code,
    billing_cycle: SELECTED_PLAN.billingCycle,
    business_name: values.legalName,
    // The form's dropdowns use the backend's values; the schema has already rejected the empty placeholder.
    constitution_of_business: values.constitution as ConstitutionOfBusiness,
    industry_category: values.industry as IndustryCategory,
    has_gstin: !values.noGstin,
    gstin: values.noGstin ? undefined : values.gstin,
    einvoice_ewaybill_enabled: values.noGstin ? undefined : values.eInvoicing,
    pan: values.pan,
    pos_counter_range: values.posCounters as PosCounterRange,
    address1: values.address,
    address2: values.locality || undefined,
    pin: values.pincode,
    city: values.city,
    state_code: values.state,
  };
}

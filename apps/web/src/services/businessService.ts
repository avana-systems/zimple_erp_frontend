import type { ConstitutionOfBusiness, IndustryCategory, PosCounterRange } from "@zimple/shared";
import { API_ENDPOINTS } from "./apiConstants";
import type { TokenPair } from "./apiTypes";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";
import { tokenStorage } from "./tokenStorage";

/** A business (tenant) as the backend returns it. */
export type Business = {
  id: string;
  business_master_code: number;
  business_name: string;
  email: string | null;
  mobile: string | null;
  whatsapp: string | null;
  address1: string | null;
  address2: string | null;
  city: string | null;
  pin: string | null;
  district: string | null;
  state_code: string | null;
  country: string;
  industry_category: IndustryCategory | null;
  pos_counter_range: PosCounterRange | null;
  status: "onboarding" | "active" | "suspended" | "closed";
  currency_code: string;
  time_zone: string;
  setup_completed_at: string | null;
};

/** POST /business-masters: the whole Business Registration form, saved in one transaction. */
export type RegisterBusinessRequest = {
  plan_code: string;
  billing_cycle?: "monthly" | "yearly";
  /** Legal / trade name. */
  business_name: string;
  constitution_of_business: ConstitutionOfBusiness;
  industry_category: IndustryCategory;
  /** false = "I do not have GSTIN"; gstin is then ignored. */
  has_gstin: boolean;
  gstin?: string;
  gst_registration_type?: "regular" | "composition";
  einvoice_ewaybill_enabled?: boolean;
  /** Must equal GSTIN characters 3–12. */
  pan: string;
  pos_counter_range: PosCounterRange;
  address1: string;
  /** Locality / landmark. */
  address2?: string;
  pin: string;
  city: string;
  /** GST state code; must match the GSTIN's first two digits. */
  state_code: string;
  currency_code?: string;
  time_zone?: string;
};

export type RegisterBusinessResponse = {
  business: Business;
  legal_entity: { id: string; legal_name: string; pan: string; constitution_of_business: ConstitutionOfBusiness };
  gst_registration: { id: string; gstin: string; state_code: string; einvoice_enabled: boolean; ewaybill_enabled: boolean } | null;
  primary_location: { id: string; location_name: string; state_code: string };
  subscription: { status: string; plan_code: string; trial_ends_at: string | null };
  /** New tokens bound to the new business. */
  tokens: TokenPair;
};

export type UpdateBusinessRequest = Partial<
  Pick<Business, "business_name" | "email" | "mobile" | "whatsapp" | "address1" | "address2" | "city" | "pin" | "district" | "state_code" | "country" | "time_zone">
>;

export type SetupStatus = {
  business_status: Business["status"];
  setup_completed_at: string | null;
  can_complete: boolean;
  steps: {
    key: "business_profile" | "legal_entity" | "gst_registration" | "location" | "financial_year" | "employees";
    title: string;
    required: boolean;
    done: boolean;
    count?: number;
  }[];
};

export const businessService = {
  /** Creates the owner's business and starts its subscription; switches the session to it. */
  register: async (body: RegisterBusinessRequest) => {
    const result = await unwrap<RegisterBusinessResponse>(axiosInstance.post(API_ENDPOINTS.business.register, body));
    tokenStorage.save(result.tokens);
    return result;
  },

  mine: () => unwrap<Business[]>(axiosInstance.get(API_ENDPOINTS.business.mine)),

  /** Opens another of the owner's businesses; returns tokens bound to it. */
  switch: async (businessId: string) => {
    const tokens = await unwrap<TokenPair>(axiosInstance.post(API_ENDPOINTS.business.switch, { business_id: businessId }));
    tokenStorage.save(tokens);
    return tokens;
  },

  current: () => unwrap<Business>(axiosInstance.get(API_ENDPOINTS.business.current)),

  updateCurrent: (body: UpdateBusinessRequest) => unwrap<Business>(axiosInstance.patch(API_ENDPOINTS.business.current, body)),

  setupStatus: () => unwrap<SetupStatus>(axiosInstance.get(API_ENDPOINTS.business.setupStatus)),

  completeSetup: () => unwrap<SetupStatus>(axiosInstance.post(API_ENDPOINTS.business.completeSetup)),
};

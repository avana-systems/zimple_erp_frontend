import { API_ENDPOINTS } from "./apiConstants";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

/** A company/legal entity under the current business (holds the PAN). */
export type LegalEntity = {
  id: string;
  legal_entity_master_code: number;
  legal_name: string;
  trade_name: string | null;
  pan: string | null;
  cin: string | null;
  is_active: boolean;
};

export type CreateLegalEntityRequest = { legal_name: string; trade_name?: string; pan?: string; cin?: string };

export type GstRegistration = {
  id: string;
  legal_entity_master_id: string;
  gstin: string;
  state_code: string;
  registration_type: "regular" | "composition" | "sez_unit" | "sez_developer" | "casual" | "non_resident";
  einvoice_enabled: boolean;
  ewaybill_enabled: boolean;
  effective_from: string;
  effective_to: string | null;
  is_active: boolean;
};

export type CreateGstRegistrationRequest = {
  gstin: string;
  registration_type?: GstRegistration["registration_type"];
  einvoice_enabled?: boolean;
  ewaybill_enabled?: boolean;
  /** YYYY-MM-DD */
  effective_from: string;
};

export const legalEntityService = {
  list: () => unwrap<LegalEntity[]>(axiosInstance.get(API_ENDPOINTS.legalEntity.list)),

  create: (body: CreateLegalEntityRequest) => unwrap<LegalEntity>(axiosInstance.post(API_ENDPOINTS.legalEntity.list, body)),

  listGstRegistrations: (legalEntityId: string) =>
    unwrap<GstRegistration[]>(axiosInstance.get(API_ENDPOINTS.legalEntity.gstRegistrations(legalEntityId))),

  /** The GSTIN's PAN must match the legal entity's PAN; the backend checks this. */
  createGstRegistration: (legalEntityId: string, body: CreateGstRegistrationRequest) =>
    unwrap<GstRegistration>(axiosInstance.post(API_ENDPOINTS.legalEntity.gstRegistrations(legalEntityId), body)),
};

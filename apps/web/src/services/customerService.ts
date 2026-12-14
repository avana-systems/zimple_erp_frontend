import { API_ENDPOINTS } from "./apiConstants";
import type { Paginated } from "./apiTypes";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

export type CustomerType = "b2b_wholesale" | "b2c_retail" | "institutional";

/** A customer as the backend stores it (GET /customer-masters/:id, list rows, POST / PATCH answers). */
export type Customer = {
  id: string;
  customer_master_code: number;
  customer_type: CustomerType;
  customer_name: string;
  customer_contact_person: string | null;
  customer_location_id: string | null;
  customer_gstin: string | null;
  /** Last GST portal answer, e.g. "Active"; null when never checked. */
  customer_gstin_status: string | null;
  customer_gstin_taxpayer_type: string | null;
  customer_gstin_verified_at: string | null;
  /** E.164, e.g. "+919810923811". */
  customer_phone: string | null;
  customer_is_whatsapp_same: boolean;
  customer_whatsapp: string | null;
  customer_email: string | null;
  customer_ebill_auto: boolean;
  customer_add1: string | null;
  customer_add2: string | null;
  customer_pincode: string | null;
  customer_city: string | null;
  customer_district: string | null;
  customer_state_code: string | null;
  customer_allow_credit: boolean;
  customer_account_id: string | null;
  customer_credit_limit: string | null;
  customer_credit_days: number;
  customer_birthdate: string | null;
  customer_anniversary: string | null;
  customer_tier: string;
  customer_loyalty_points: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

/** A Customer Directory row: the customer plus its origin location and money owed. */
export type CustomerListItem = Customer & { location_master_code: number | null; location_name: string | null; outstanding: string };

export type CreditHealth = {
  allow_credit: boolean;
  credit_limit: string | null;
  current_outstanding: string;
  available_credit: string | null;
  utilization_pct: number | null;
  overdue_invoices: number;
  overdue_amount: string;
  credit_days: number;
  status: "healthy" | "warning" | "overdue" | "over_limit" | "credit_disabled";
};

/** GET /customer-masters/:id: the customer with the edit screen's header and credit panels. */
export type CustomerDetail = Customer & {
  origin_location: { id: string; location_master_code: number; location_name: string; state_code: string } | null;
  created_by_name: string | null;
  updated_by_name: string | null;
  last_activity: { sale_date_time: string; bill_num: string; counter_name: string | null; location_name: string | null } | null;
  credit_account: { id: string; accounts_master_code: number; acc_name: string } | null;
  credit_health: CreditHealth;
  supply_type: "intra_state" | "inter_state" | null;
};

export type CustomerSummary = { all: number; b2b_wholesale: number; b2c_retail: number; institutional: number; credit_active: number };

export type CustomerOptions = {
  customer_types: { value: CustomerType; label: string; hint: string }[];
  customer_tiers: { value: string; label: string }[];
  credit_period_presets: { value: number; label: string }[];
};

export type CustomerGstinCheck = {
  id: string;
  kind: "gstin" | "uin";
  valid: true;
  state_code: string;
  state_name: string | null;
  pan: string | null;
  existing_customer: { id: string; customer_master_code: number; customer_name: string } | null;
  portal_configured: boolean;
  portal_details: { legal_name?: string; status?: string; taxpayer_type?: string } | null;
};

export type CustomerGstinVerification = {
  portal_configured: boolean;
  checked: boolean;
  customer_gstin_status: string | null;
  is_active_taxpayer: boolean | null;
};

export type CustomerSupplyType = {
  place_of_supply_state_code: string;
  place_of_supply_state_name: string | null;
  supply_type: "intra_state" | "inter_state";
  tax_split: "CGST+SGST" | "IGST";
  label: string;
};

export type CustomerLoyalty = { points: number; value: string; can_redeem: boolean; settings: { is_enabled: boolean } };

export type CustomerAuditEntry = {
  id: string;
  action: "create" | "quick_add" | "update" | "gstin_verify";
  changes: Record<string, { from: unknown; to: unknown }>;
  changed_fields: string[];
  created_at: string;
  created_by_name: string | null;
};

export type StatementEntry = {
  entry_date: string;
  entry_type: "opening" | "bill" | "payment" | "receipt" | "return";
  reference: string | null;
  particulars: string;
  debit: string;
  credit: string;
  balance: string;
};

export type CustomerStatement = {
  from: string;
  to: string;
  opening_balance: string;
  total_debit: string;
  total_credit: string;
  closing_balance: string;
  entries: StatementEntry[];
};

export type WhatsappStatementResult = { status: string; sent_to: string; entries: number };

/** Body of POST /customer-masters and PATCH /customer-masters/:id. */
export type SaveCustomerRequest = {
  customer_type: CustomerType;
  customer_name: string;
  customer_contact_person?: string;
  customer_location_id: string;
  customer_gstin?: string;
  customer_phone: string;
  customer_is_whatsapp_same: boolean;
  customer_whatsapp?: string;
  customer_email?: string;
  customer_ebill_auto: boolean;
  customer_add1: string;
  customer_add2?: string;
  customer_pincode: string;
  customer_city: string;
  customer_district?: string;
  customer_state_code?: string;
  customer_allow_credit: boolean;
  customer_credit_limit?: string;
  customer_credit_days: number;
  customer_birthdate?: string;
  customer_anniversary?: string;
  customer_tier: string;
};

export type CustomerListQuery = { search?: string; customer_type?: CustomerType; credit_active?: boolean; pageSize: number };

export const customerService = {
  /** Customers matching a name, phone, GSTIN or customer code. */
  search: async (search: string) => (await unwrap<Paginated<Customer>>(axiosInstance.get(API_ENDPOINTS.customer.list, { params: { search } }))).data,

  /** Customer Directory page: search plus the type / credit tab, with outstanding. */
  list: (query: CustomerListQuery) => unwrap<Paginated<CustomerListItem>>(axiosInstance.get(API_ENDPOINTS.customer.list, { params: query })),

  get: (id: string) => unwrap<Customer>(axiosInstance.get(API_ENDPOINTS.customer.byId(id))),

  detail: (id: string) => unwrap<CustomerDetail>(axiosInstance.get(API_ENDPOINTS.customer.byId(id))),

  summary: () => unwrap<CustomerSummary>(axiosInstance.get(API_ENDPOINTS.customer.summary)),

  options: () => unwrap<CustomerOptions>(axiosInstance.get(API_ENDPOINTS.customer.options)),

  nextCode: () => unwrap<{ next_customer_master_code: number }>(axiosInstance.get(API_ENDPOINTS.customer.nextCode)),

  /** Format and check digit of a GSTIN / UIN, its state, and any customer already using it. */
  checkGstin: (gstin: string) => unwrap<CustomerGstinCheck>(axiosInstance.get(API_ENDPOINTS.customer.gstinCheck(gstin))),

  /** Re-checks the saved GSTIN on the GST portal. */
  verifyGstin: (id: string) => unwrap<CustomerGstinVerification>(axiosInstance.post(API_ENDPOINTS.customer.gstinVerify(id))),

  /** Intra-state (CGST+SGST) or inter-state (IGST) for an origin location and a state / GSTIN. */
  supplyType: (params: { location_id: string; state_code?: string; customer_gstin?: string }) =>
    unwrap<CustomerSupplyType>(axiosInstance.get(API_ENDPOINTS.customer.supplyType, { params })),

  loyalty: (id: string) => unwrap<CustomerLoyalty>(axiosInstance.get(API_ENDPOINTS.customer.loyalty(id))),

  audit: (id: string) => unwrap<Paginated<CustomerAuditEntry>>(axiosInstance.get(API_ENDPOINTS.customer.audit(id))),

  statement: (id: string) => unwrap<CustomerStatement>(axiosInstance.get(API_ENDPOINTS.customer.statement(id))),

  sendStatementOnWhatsapp: (id: string) => unwrap<WhatsappStatementResult>(axiosInstance.post(API_ENDPOINTS.customer.statementWhatsapp(id), {})),

  create: (body: SaveCustomerRequest) => unwrap<Customer>(axiosInstance.post(API_ENDPOINTS.customer.list, body)),

  update: (id: string, body: SaveCustomerRequest) => unwrap<Customer>(axiosInstance.patch(API_ENDPOINTS.customer.byId(id), body)),

  /** "Save Draft": stores the form as typed, without validation. */
  saveDraft: (body: { customer_master_id?: string; payload: Record<string, unknown> }) => unwrap<{ id: string }>(axiosInstance.post(API_ENDPOINTS.customer.drafts, body)),

  /** Quick add at the POS: returns the existing customer when the phone is already known. */
  quickAdd: (body: { customer_name: string; customer_phone: string }) => unwrap<Customer>(axiosInstance.post(API_ENDPOINTS.customer.quick, body)),
};

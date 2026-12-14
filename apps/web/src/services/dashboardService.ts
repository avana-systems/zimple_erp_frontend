import { API_ENDPOINTS } from "./apiConstants";
import type { Paginated } from "./apiTypes";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

/** Location + as-of date every dashboard call takes. No location = the whole business; no date = today (IST). */
export type DashboardScope = { location_master_id?: string; date?: string };

/** Money comes back as a decimal string, e.g. "1842850.00". */
type Money = string;

export type DashboardTender = { mop_type: string; amount: Money; share_pct: string | null };

export type DashboardMarginCategory = { item_category_id: string | null; item_category_name: string; revenue: Money; gross_margin: Money; margin_pct: string | null };

export type DashboardItcSupplier = { account_master_id: string; supplier_name: string; itc_status: string; bills: number; tax: Money };

export type DashboardCompliancePct = { required: number; generated: number; compliance_pct: string | null };

/** GET /dashboard/overview: header, KPI cards and alerts. */
export type DashboardOverview = {
  as_of: string;
  period: { from: string; to: string };
  scope: { location_master_id: string | null; location_name: string | null; active_locations?: number; gstin?: string | null };
  financial_year: { fy_label: string; start_date: string; end_date: string; status: string; quarter: number; quarter_label: string } | null;
  sales: { bills_today: number; gross_today: Money; returns_today: Money; net_today: Money; net_same_day_last_week: Money; change_pct: string | null; net_mtd: Money; tenders: DashboardTender[] };
  purchases: { invoices_today: number; grns_today: number; consignments_today: number; amount_today: Money; amount_mtd: Money; returns_today: Money; returns_mtd: Money; quarantine: { batches: number; qty: string } };
  margin: { revenue_mtd: Money; cost_mtd: Money; gross_margin_mtd: Money; margin_pct: string | null; by_category: DashboardMarginCategory[]; ebitda: string | null };
  tax: {
    today: { cgst: Money; sgst: Money; igst: Money; cess: Money; output_tax: Money };
    output_tax_mtd: Money;
    itc_mtd: { available: Money; pending_2b: Money; on_hold: Money; not_applicable: Money };
  };
  debtors: { parties: number; bills: number; total: Money; over_30_days: Money; overdue_by_credit_terms: Money; ageing: { d0_15: Money; d16_30: Money; d31_60: Money; d61_90: Money; d90_plus: Money } };
  creditors: { suppliers: number; bills: number; total: Money; overdue: Money; due_this_week: Money; due_within_15_days: Money; due_16_30_days: Money; due_later: Money };
  compliance: {
    eway: DashboardCompliancePct;
    einvoice: DashboardCompliancePct;
    gstr1: unknown;
    gstr3b: unknown;
    gsp: { configured: boolean; last_synced_at: string | null };
  };
  alerts: {
    itc_reconciliation: { bills: number; tax_at_risk: Money; suppliers: DashboardItcSupplier[] };
    stock_buffer: { items: number; critical: number };
  };
};

export type LocationHealth = "optimal" | "review_target" | "no_target";

/** One row of GET /dashboard/locations. */
export type DashboardLocation = {
  location_master_id: string;
  location_master_code: number;
  location_name: string;
  location_type_name: string | null;
  state_code: string | null;
  state_name: string | null;
  gstin: string | null;
  daily_sales_target: Money | null;
  net_today: Money;
  net_mtd: Money;
  gst_mtd: Money;
  achievement_pct: string | null;
  stock_value: Money;
  stock_turn: string | null;
  outstanding: Money;
  health: LocationHealth;
};

export type DashboardLocations = { as_of: string; days_elapsed: number; totals: { net_mtd: Money; gst_mtd: Money; outstanding: Money }; locations: DashboardLocation[] };

export type StockAlert = {
  item_master_id: string;
  item_name: string;
  sku: string | null;
  hsn: string | null;
  unit: string | null;
  location_name: string;
  on_hand: string;
  min_qty: string;
  lead_time_days: number | null;
  supplier_name: string | null;
  severity: "critical" | "warning";
};

export type DashboardStockAlerts = { total: number; critical: number; items: StockAlert[] };

export type ExpiringBatch = {
  item_master_id: string;
  item_name: string;
  item_unit_name: string | null;
  item_child_barcode_id: string;
  item_child_barcode: string;
  batch_no: string | null;
  days_left: number;
  item_qty: string;
  item_mrp: Money;
  supplier_name: string | null;
  supplier_return_possible: boolean;
};

export type DashboardExpiringBatches = { as_of: string; from_days: number; to_days: number; lots: number; at_risk_cost: Money; at_risk_mrp: Money; batches: ExpiringBatch[] };

/** One bill of GET /dashboard/sales-feed. */
export type SalesFeedBill = {
  id: string;
  bill_num: string;
  status: "posted" | "cancelled";
  sales_type_name: string | null;
  counter_name: string | null;
  customer_name: string | null;
  customer_gstin: string | null;
  is_b2b: boolean;
  is_inter_state: boolean;
  place_of_supply: string | null;
  place_of_supply_name: string | null;
  hsn_codes: string[] | null;
  taxable_amount: Money;
  cgst_amount: Money;
  sgst_amount: Money;
  igst_amount: Money;
  cess_amount: Money;
  total_amount: Money;
  balance_due: Money;
  payment_status: "paid" | "partial" | "unpaid";
  payment_modes: string[] | null;
  customer_credit_days: number | null;
  irn_ack_no: string | null;
  eway_bill_no: string | null;
};

export type SalesFeedQuery = DashboardScope & { hsn?: string; page: number; pageSize: number };

export const dashboardService = {
  overview: (scope: DashboardScope) => unwrap<DashboardOverview>(axiosInstance.get(API_ENDPOINTS.dashboard.overview, { params: scope })),

  locations: (scope: DashboardScope) => unwrap<DashboardLocations>(axiosInstance.get(API_ENDPOINTS.dashboard.locations, { params: scope })),

  /** Sets a location's daily net sales target in ₹ (null clears it). */
  setDailyTarget: (locationId: string, target: string | null) =>
    unwrap<unknown>(axiosInstance.put(API_ENDPOINTS.dashboard.dailyTarget(locationId), { daily_sales_target: target })),

  stockAlerts: (scope: DashboardScope, limit: number) =>
    unwrap<DashboardStockAlerts>(axiosInstance.get(API_ENDPOINTS.dashboard.stockAlerts, { params: { ...scope, limit } })),

  expiringBatches: (scope: DashboardScope, fromDays: number, toDays: number, limit: number) =>
    unwrap<DashboardExpiringBatches>(axiosInstance.get(API_ENDPOINTS.dashboard.expiringBatches, { params: { ...scope, from_days: fromDays, to_days: toDays, limit } })),

  salesFeed: (query: SalesFeedQuery) => unwrap<Paginated<SalesFeedBill>>(axiosInstance.get(API_ENDPOINTS.dashboard.salesFeed, { params: query })),
};

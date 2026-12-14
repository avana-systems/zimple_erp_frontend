import type { PosPaymentType } from "@zimple/shared";
import { API_ENDPOINTS } from "./apiConstants";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

/** A lot (batch) with stock at the location, earliest expiry first. Amounts here are numbers, not strings. */
export type ProductLot = {
  item_child_barcode_id: string;
  item_child_barcode: string;
  item_qty: number;
  item_child_mrp: number | null;
  item_child_sales_rate: number | null;
  expiry_date: string | null;
};

/** GET /pos/product-search: an item with its on-hand stock and lots at the location. */
export type ProductSearchResult = {
  item_master_id: string;
  item_name: string;
  item_print_name: string | null;
  item_master_product_code: string | null;
  item_default_mrp: string | null;
  item_default_sales_rate: string | null;
  item_barcode: string | null;
  on_hand: string;
  lots: ProductLot[] | null;
};

export type Counter = {
  id: string;
  counter_master_code: number;
  counter_name: string;
  location_master_id: string;
  receipt_printer: string | null;
  is_active: boolean;
};

/** GET /pos/sync-status: last bill and the counter's open shift. */
export type SyncStatus = {
  server_time: string;
  last_bill_at: string | null;
  offline_bills: number;
  flagged_bills: number;
  open_shift: { id: string; cashier_shift_code: number; opened_at: string; business_date: string } | null;
};

/** GET /sales-settings. */
export type SalesSettings = {
  price_includes_tax: boolean;
  max_line_discount_pct: string;
  max_bill_discount_pct: string;
  round_off_to: string;
  allow_credit_sales: boolean;
  require_open_shift: boolean;
  bill_number_prefix: string;
  allow_sale_above_mrp: boolean;
};

export type ModeOfPayment = {
  id: string;
  mop_code: number;
  mop_name: string;
  /** "cash" | "card" | "upi" | "wallet" | "bank" | "credit_note" | "credit" */
  mop_type: PosPaymentType | (string & {});
  is_active: boolean;
};

/** The location a counter belongs to; its state decides CGST/SGST or IGST. */
export type PosLocation = { id: string; location_master_code: number; location_name: string; state_code: string; city: string | null };

export const posService = {
  /** Items matching a name, barcode, product code or lot barcode, with stock at the location (max 25). */
  productSearch: (locationId: string, q: string, signal?: AbortSignal) =>
    unwrap<ProductSearchResult[]>(axiosInstance.get(API_ENDPOINTS.pos.productSearch, { params: { location_master_id: locationId, q }, signal })),

  syncStatus: (counterId: string, locationId: string) =>
    unwrap<SyncStatus>(axiosInstance.get(API_ENDPOINTS.pos.syncStatus, { params: { counter_master_id: counterId, location_master_id: locationId } })),

  counters: () => unwrap<Counter[]>(axiosInstance.get(API_ENDPOINTS.pos.counters)),

  /** Adds a till (counter) at a location. */
  createCounter: (body: { counter_name: string; location_master_id: string }) => unwrap<Counter>(axiosInstance.post(API_ENDPOINTS.pos.counters, body)),

  /** Opens a cashier shift on the counter with the cash counted in the drawer. */
  openShift: (body: { counter_master_id: string; opening_float: string }) => unwrap<{ id: string }>(axiosInstance.post(API_ENDPOINTS.pos.shifts, body)),

  /** The business's locations (plain array). */
  locations: () => unwrap<PosLocation[]>(axiosInstance.get(API_ENDPOINTS.location.list)),

  location: (id: string) => unwrap<PosLocation>(axiosInstance.get(API_ENDPOINTS.location.byId(id))),

  settings: () => unwrap<SalesSettings>(axiosInstance.get(API_ENDPOINTS.pos.settings)),

  modesOfPayment: () => unwrap<ModeOfPayment[]>(axiosInstance.get(API_ENDPOINTS.pos.modesOfPayment, { params: { is_active: true } })),
};

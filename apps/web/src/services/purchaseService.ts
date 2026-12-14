import type { PurchasePaymentMode } from "@zimple/shared";
import { API_ENDPOINTS } from "./apiConstants";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

/** GET /purchase-entry/context: header, bill number, GST and badges of the entry screen for one location. */
export type PurchaseContext = {
  bill_date: string;
  location: { id: string; location_name: string; state_code: string | null };
  financial_year: { fy_label: string; quarter_label: string } | null;
  bill_no: { next_purchase_entry_no: string | null; reserved: boolean };
  gst: { gstin: string; active: boolean } | null;
  gsp: { configured: boolean; last_synced_at: string | null };
  purchaser: { name: string | null; roles: string[] };
  counter: { counter_master_id: string; counter_name: string } | null;
  badges: { held_bills: number; draft_bills: number; itc_pending: number };
  can_post: boolean;
  blockers: { code: string; message: string }[];
};

/** A supplier ledger account (GET /accounts-masters/suppliers). */
export type Supplier = {
  id: string;
  accounts_master_code: number;
  acc_name: string;
  acc_gstin: string | null;
  acc_mob: string | null;
  acc_city: string | null;
};

/** GET /purchase-entry/suppliers/frequent. */
export type FrequentSupplier = {
  account_master_id: string;
  acc_name: string;
  acc_gstin: string | null;
  acc_mob: string | null;
  acc_city: string | null;
  vendor_code: string;
};

/** GET /purchase-entry/suppliers/:id/panel: the supplier card with ledger and credit. */
export type SupplierPanel = {
  account_master_id: string;
  vendor_code: string;
  acc_name: string;
  acc_gstin: string | null;
  address: string | null;
  acc_mob: string | null;
  acc_supplier_tier: string | null;
  payment_terms: { credit_days: number; label: string };
  ledger: { balance: string; balance_type: "Dr" | "Cr" };
  credit: { limit: string | null; used_pct: string | null; available: string | null; over_limit: boolean };
};

/** POST /accounts-masters/suppliers. */
export type CreateSupplierRequest = {
  acc_name: string;
  acc_gstin?: string;
  acc_mob?: string;
  acc_cred_period?: number;
};

/** An item row of the purchase grid search / scan, with this supplier's last terms. */
export type PurchaseItem = {
  item_master_id: string;
  item_name: string;
  item_master_product_code: string | null;
  item_barcode: string | null;
  purchasable: boolean;
  item_category_name: string | null;
  item_brand_name: string | null;
  item_unit_name: string | null;
  item_hsn: string | null;
  item_tax_master_id: string | null;
  gst_rate: string | null;
  item_default_mrp: string | null;
  item_is_batch_tracked: boolean;
  item_is_expiry_tracked: boolean;
  stock_qty: string;
  last_purchase: { item_child_purchase_rate: string; discount_pct: string; item_child_mrp: string | null } | null;
  last_rate_any_supplier: string | null;
};

/** GET /purchase-entry/items/scan/:code: the item, plus the lot when a lot barcode was scanned. */
export type PurchaseScan = {
  item: PurchaseItem;
  lot: { item_child_barcode_id: string; batch_no: string | null; mfg_date: string | null; expiry_date: string | null; item_child_mrp: string | null; item_child_purchase_rate: string | null } | null;
};

/** GET /purchase-entry/categories: a "Rapid Inward" category chip. */
export type PurchaseCategory = {
  item_category_id: string;
  item_category_name: string;
  sku_count: number;
  gst_rates: string[] | null;
  common_hsn: string | null;
};

/** GET /purchase-entry/suppliers/:id/import-sources. */
export type ImportSources = {
  challans: { purchase_challan_register_id: string; purchase_challan_no: string | null; purchase_challan_date: string; net_amount: string; line_count: number }[];
  orders: { purchase_order_register_id: string; purchase_order_no: string | null; purchase_order_date: string; net_amount: string; pending_qty: string }[];
};

/** One line from GET /purchase-entry/import-lines. */
export type ImportLine = {
  purchase_challan_register_details_id?: string;
  item_master_id: string;
  item_barcode: string | null;
  item_child_qty: string;
  item_child_free_qty: string | null;
  item_child_purchase_rate: string | null;
  item_child_mrp: string | null;
  discount_pct: string | null;
  item_tax_master_id: string | null;
  batch_no?: string | null;
  mfg_date?: string | null;
  expiry_date?: string | null;
  item_child_barcode_id?: string | null;
  item_name: string;
  item_hsn: string | null;
  gst_rate: string | null;
  item_unit_name: string | null;
};

export type ImportedLines = {
  source: "challan" | "order";
  header: { purchase_challan_register_id?: string; purchase_order_register_id?: string | null; purchase_challan_no?: string; purchase_order_no?: string };
  lines: ImportLine[];
};

/** A line as POST /purchase-invoices and /preview take it. */
export type PurchaseLineRequest = {
  item_master_id: string;
  item_barcode?: string;
  item_child_qty: string;
  item_child_free_qty?: string;
  item_child_purchase_rate?: string;
  item_child_mrp?: string;
  discount_pct?: string;
  item_tax_master_id?: string;
  batch_no?: string;
  mfg_date?: string;
  expiry_date?: string;
  item_child_barcode_id?: string;
  purchase_challan_register_details_id?: string;
};

export type PurchaseInvoiceRequest = {
  location_master_id: string;
  account_master_id: string;
  purchase_invoice_no?: string;
  purchase_invoice_date: string;
  purchase_order_register_id?: string;
  purchase_challan_register_id?: string;
  payment_mode: PurchasePaymentMode;
  payment_reference_no?: string;
  counter_master_id?: string;
  pending_bill_ref?: string;
  post?: boolean;
  lines: PurchaseLineRequest[];
};

export type TaxSlab = { gst_rate: string; taxable_value: string; cgst_amount: string; sgst_amount: string; igst_amount: string; cess_amount: string };

/** POST /purchase-invoices/preview (and the saved invoice): totals and the settlement summary. */
export type PurchaseSettlement = {
  is_inter_state: boolean;
  taxable_amount: string;
  cgst_amount: string;
  sgst_amount: string;
  igst_amount: string;
  cess_amount: string;
  round_off: string;
  net_amount: string;
  lines: { taxable_value: string; line_total: string }[];
  summary: { line_count: number; total_billed_qty: string; total_free_qty: string; total_units: string; total_discount: string; tax_slabs: TaxSlab[] };
  warnings?: { code: string; message: string }[];
};

export type PurchaseInvoice = PurchaseSettlement & { id: string; purchase_entry_no: string | null; status: string };

/** GET /purchase-bill-pendings: the "Recall Held Bills" list. */
export type HeldPurchaseBill = {
  pending_bill_ref: string;
  pending_bill_name: string | null;
  supplier_name: string | null;
  line_count: number;
  approx_total: string;
};

/** PUT /purchase-bill-pendings/:ref: the form as typed; `header` and `lines` come back in `payload`. */
export type HoldPurchaseBillRequest = {
  location_master_id: string;
  account_master_id?: string;
  pending_bill_name?: string;
  purchase_invoice_no?: string;
  header: Record<string, unknown>;
  lines: Record<string, unknown>[];
};

export type HeldPurchaseBillDetail = { pending_bill_ref: string; payload: Record<string, unknown> & { lines?: Record<string, unknown>[] } };

type SupplierQuery = { account_master_id?: string; location_master_id?: string };

/** Purchase Invoice entry: lookups (purchase-entry), suppliers, preview, saving and held bills. */
export const purchaseService = {
  context: (locationId: string) =>
    unwrap<PurchaseContext>(axiosInstance.get(API_ENDPOINTS.purchase.context, { params: { location_master_id: locationId } })),

  suppliers: (search: string, signal?: AbortSignal) =>
    unwrap<Supplier[]>(axiosInstance.get(API_ENDPOINTS.supplier.list, { params: { search, is_active: true }, signal })),

  frequentSuppliers: (locationId: string) =>
    unwrap<FrequentSupplier[]>(axiosInstance.get(API_ENDPOINTS.purchase.frequentSuppliers, { params: { location_master_id: locationId } })),

  supplierPanel: (supplierId: string) => unwrap<SupplierPanel>(axiosInstance.get(API_ENDPOINTS.purchase.supplierPanel(supplierId))),

  createSupplier: (body: CreateSupplierRequest) => unwrap<Supplier>(axiosInstance.post(API_ENDPOINTS.supplier.list, body)),

  items: (params: SupplierQuery & { search?: string; item_category_id?: string }, signal?: AbortSignal) =>
    unwrap<PurchaseItem[]>(axiosInstance.get(API_ENDPOINTS.purchase.items, { params, signal })),

  scan: (code: string, params: SupplierQuery) => unwrap<PurchaseScan>(axiosInstance.get(API_ENDPOINTS.purchase.scan(code), { params })),

  categories: (supplierId?: string) =>
    unwrap<PurchaseCategory[]>(axiosInstance.get(API_ENDPOINTS.purchase.categories, { params: supplierId ? { account_master_id: supplierId } : {} })),

  importSources: (supplierId: string) => unwrap<ImportSources>(axiosInstance.get(API_ENDPOINTS.purchase.importSources(supplierId))),

  importLines: (params: { purchase_challan_register_id: string } | { purchase_order_register_id: string }) =>
    unwrap<ImportedLines>(axiosInstance.get(API_ENDPOINTS.purchase.importLines, { params })),

  preview: (body: PurchaseInvoiceRequest, signal?: AbortSignal) =>
    unwrap<PurchaseSettlement>(axiosInstance.post(API_ENDPOINTS.purchase.preview, body, { signal })),

  create: (body: PurchaseInvoiceRequest) => unwrap<PurchaseInvoice>(axiosInstance.post(API_ENDPOINTS.purchase.invoices, body)),

  heldBills: (locationId: string) =>
    unwrap<{ count: number; items: HeldPurchaseBill[] }>(axiosInstance.get(API_ENDPOINTS.purchase.heldBills, { params: { location_master_id: locationId } })),

  heldBill: (ref: string) => unwrap<HeldPurchaseBillDetail>(axiosInstance.get(API_ENDPOINTS.purchase.heldBill(ref))),

  holdBill: (ref: string, body: HoldPurchaseBillRequest) => unwrap<HeldPurchaseBillDetail>(axiosInstance.put(API_ENDPOINTS.purchase.heldBill(ref), body)),
};

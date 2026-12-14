import { API_ENDPOINTS } from "./apiConstants";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

export type SalesLineRequest = {
  item_master_id: string;
  /** Lot to sell from; omitted = earliest expiry first. */
  item_child_barcode_id?: string;
  item_qty: string;
  item_sale_rate?: string;
};

export type SalesPaymentRequest = { mode_of_payment_id: string; amount: string; reference_no?: string };

/** POST /sales-registers: a POS bill, posted at once. */
export type CreateBillRequest = {
  location_master_id: string;
  counter_master_id?: string;
  customer_master_id?: string;
  customer_name?: string;
  customer_phone?: string;
  lines: SalesLineRequest[];
  other_discounts?: string;
  payments?: SalesPaymentRequest[];
  /** Idempotency key: retrying with the same key never bills twice. */
  client_bill_uuid: string;
  /** Held bill to close once billed. */
  pending_bill_ref?: string;
};

export type BillLine = {
  id: string;
  line_no: number;
  item_master_id: string;
  item_name: string;
  item_hsn: string | null;
  item_child_barcode: string | null;
  item_mrp: string | null;
  item_sale_rate: string;
  item_qty: string;
  discount_amount: string;
  item_gst_rate: string;
  taxable_value: string;
  item_row_total: string;
};

export type BillPayment = { id: string; mop_name: string; mop_type: string; mop_id_amount: string };

/** A saved bill with its lines and payments (amounts are decimal strings). */
export type Bill = {
  id: string;
  bill_num: string;
  sale_date_time: string;
  customer_name: string | null;
  customer_phone: string | null;
  customer_gstin: string | null;
  bill_total: string;
  discount_total: string;
  taxable_amount: string;
  cgst_amount: string;
  sgst_amount: string;
  igst_amount: string;
  cess_amount: string;
  other_discounts: string;
  round_off: string;
  total_amount: string;
  paid_amount: string;
  balance_due: string;
  change_returned: string;
  lines: BillLine[];
  payments: BillPayment[];
};

/** GET /sales-registers/:id/print: what goes on the receipt. */
export type BillPrint = {
  seller: { business_name: string; location_name: string; address: string | null; city: string | null; pin: string | null; phone: string | null; gstin: string | null };
  bill: Bill;
  tax_summary: { gst_rate: string; taxable_value: string; cgst_amount: string; sgst_amount: string; igst_amount: string; cess_amount: string }[];
  savings: string;
  copy: "ORIGINAL" | "DUPLICATE";
};

/** GET /sales-bill-pendings: one held bill, summarised. */
export type HeldBillSummary = {
  pending_bill_ref: string;
  pending_bill_name: string | null;
  customer_master_id: string | null;
  line_count: number;
  total: string;
  held_at: string;
};

export type HeldBillLine = {
  line_no: number;
  item_master_id: string;
  item_child_barcode_id: string | null;
  item_qty: string;
  item_sale_rate: string;
};

export type HeldBill = {
  pending_bill_ref: string;
  pending_bill_name: string | null;
  customer_master_id: string | null;
  lines: HeldBillLine[];
};

/** PUT /sales-bill-pendings/:ref body. */
export type HoldBillRequest = {
  location_master_id: string;
  counter_master_id?: string;
  customer_master_id?: string;
  pending_bill_name?: string;
  lines: { item_master_id: string; item_child_barcode_id?: string; item_qty: string; item_sale_rate?: string }[];
};

export const salesService = {
  createBill: (body: CreateBillRequest) => unwrap<Bill & { change_returned: string }>(axiosInstance.post(API_ENDPOINTS.sales.bills, body)),

  print: (id: string) => unwrap<BillPrint>(axiosInstance.get(API_ENDPOINTS.sales.print(id))),

  heldBills: (locationId: string, counterId: string) =>
    unwrap<HeldBillSummary[]>(axiosInstance.get(API_ENDPOINTS.sales.heldBills, { params: { location_master_id: locationId, counter_master_id: counterId } })),

  heldBill: (ref: string) => unwrap<HeldBill>(axiosInstance.get(API_ENDPOINTS.sales.heldBill(ref))),

  /** Saves (or replaces) the cart under `ref`. */
  holdBill: (ref: string, body: HoldBillRequest) => unwrap<HeldBill>(axiosInstance.put(API_ENDPOINTS.sales.heldBill(ref), body)),

  deleteHeldBill: (ref: string) => unwrap<unknown>(axiosInstance.delete(API_ENDPOINTS.sales.heldBill(ref))),
};

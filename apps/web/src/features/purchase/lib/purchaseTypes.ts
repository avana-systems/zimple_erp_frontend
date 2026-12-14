import type { PurchasePaymentMode } from "@zimple/shared";

/** One row of the inward grid. Amounts and quantities stay as typed (backend decimal strings). */
export type PurchaseLine = {
  key: string;
  item_master_id: string;
  item_name: string;
  item_barcode: string;
  item_category_name: string;
  item_hsn: string;
  item_unit_name: string;
  item_tax_master_id: string;
  gst_rate: string;
  item_child_qty: string;
  item_child_free_qty: string;
  item_child_purchase_rate: string;
  item_child_mrp: string;
  discount_pct: string;
  batch_no: string;
  mfg_date: string;
  expiry_date: string;
  item_child_barcode_id: string;
  purchase_challan_register_details_id: string;
  /** Tracked items need a batch number / expiry date to post. */
  item_is_batch_tracked: boolean;
  item_is_expiry_tracked: boolean;
};

/** The editable fields of a line. */
export type PurchaseLineField = "item_child_qty" | "item_child_purchase_rate" | "item_child_mrp" | "discount_pct" | "batch_no" | "expiry_date";

/** The PO or GRN the bill was imported from. */
export type PurchaseLink = { kind: "challan" | "order"; id: string; orderId: string; number: string };

export type PurchaseBillState = {
  supplierId: string | null;
  invoiceNo: string;
  invoiceDate: string;
  paymentMode: PurchasePaymentMode;
  paymentReference: string;
  link: PurchaseLink | null;
  lines: PurchaseLine[];
  /** Ref of the held bill this entry was recalled from; saving the invoice discards that hold. */
  heldRef: string | null;
  lastAdded: { name: string; at: number } | null;
};

export type PurchaseBillAction =
  | { type: "setSupplier"; supplierId: string | null }
  | { type: "setHeader"; patch: Partial<Pick<PurchaseBillState, "invoiceNo" | "invoiceDate" | "paymentMode" | "paymentReference">> }
  | { type: "addLine"; line: PurchaseLine }
  | { type: "updateLine"; key: string; field: PurchaseLineField; value: string }
  | { type: "removeLine"; key: string }
  | { type: "import"; link: PurchaseLink; lines: PurchaseLine[] }
  | { type: "load"; bill: PurchaseBillState }
  | { type: "clear" };

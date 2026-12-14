import type { PurchaseLineRequest } from "@/services/purchaseService";
import type { PurchaseLine } from "./purchaseTypes";

/** Optional fields the backend takes as typed; blanks are left out. */
const OPTIONAL_FIELDS = [
  "item_barcode",
  "item_child_free_qty",
  "item_child_purchase_rate",
  "item_child_mrp",
  "discount_pct",
  "item_tax_master_id",
  "batch_no",
  "mfg_date",
  "expiry_date",
  "item_child_barcode_id",
  "purchase_challan_register_details_id",
] as const;

/** A grid row as a purchase invoice line. */
export function toLineRequest(line: PurchaseLine): PurchaseLineRequest {
  const request: PurchaseLineRequest = { item_master_id: line.item_master_id, item_child_qty: line.item_child_qty.trim() };
  for (const field of OPTIONAL_FIELDS) {
    const value = line[field].trim();
    if (value) request[field] = value;
  }
  return request;
}

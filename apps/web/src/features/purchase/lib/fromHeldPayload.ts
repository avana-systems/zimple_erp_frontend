import { newPurchaseBill } from "./newPurchaseBill";
import type { PurchaseBillState, PurchaseLine } from "./purchaseTypes";
import type { toHeldHeader } from "./toHeldHeader";

/** A recalled held bill's payload (header fields + lines, as held) back into the bill state. */
export function fromHeldPayload(ref: string, payload: Record<string, unknown> & { lines?: Record<string, unknown>[] }): PurchaseBillState {
  const { lines = [], ...header } = payload as Partial<ReturnType<typeof toHeldHeader>> & { lines?: Record<string, unknown>[] };
  const empty = newPurchaseBill();
  return {
    ...empty,
    ...header,
    supplierId: header.supplierId ?? null,
    link: header.link ?? null,
    lines: lines.map((line) => ({ ...newEmptyLine(), ...line, key: crypto.randomUUID() }) as PurchaseLine),
    heldRef: ref,
  };
}

/** Every line field blank, so an older or partial held line still has all fields. */
function newEmptyLine(): Omit<PurchaseLine, "key"> {
  return {
    item_master_id: "",
    item_name: "",
    item_barcode: "",
    item_category_name: "",
    item_hsn: "",
    item_unit_name: "",
    item_tax_master_id: "",
    gst_rate: "0",
    item_child_qty: "",
    item_child_free_qty: "",
    item_child_purchase_rate: "",
    item_child_mrp: "",
    discount_pct: "",
    batch_no: "",
    mfg_date: "",
    expiry_date: "",
    item_child_barcode_id: "",
    purchase_challan_register_details_id: "",
    item_is_batch_tracked: false,
    item_is_expiry_tracked: false,
  };
}

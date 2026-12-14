import type { ImportLine } from "@/services/purchaseService";
import type { PurchaseLine } from "./purchaseTypes";

/** A PO / GRN line from GET /purchase-entry/import-lines as a grid row. */
export function fromImportLine(line: ImportLine): PurchaseLine {
  return {
    key: crypto.randomUUID(),
    item_master_id: line.item_master_id,
    item_name: line.item_name,
    item_barcode: line.item_barcode ?? "",
    item_category_name: "",
    item_hsn: line.item_hsn ?? "",
    item_unit_name: line.item_unit_name ?? "",
    item_tax_master_id: line.item_tax_master_id ?? "",
    gst_rate: line.gst_rate ?? "0",
    item_child_qty: line.item_child_qty,
    item_child_free_qty: line.item_child_free_qty ?? "",
    item_child_purchase_rate: line.item_child_purchase_rate ?? "",
    item_child_mrp: line.item_child_mrp ?? "",
    discount_pct: line.discount_pct ?? "",
    batch_no: line.batch_no ?? "",
    mfg_date: line.mfg_date ?? "",
    expiry_date: line.expiry_date ?? "",
    item_child_barcode_id: line.item_child_barcode_id ?? "",
    purchase_challan_register_details_id: line.purchase_challan_register_details_id ?? "",
    // The PO / GRN line does not say; the backend still checks on posting.
    item_is_batch_tracked: false,
    item_is_expiry_tracked: false,
  };
}

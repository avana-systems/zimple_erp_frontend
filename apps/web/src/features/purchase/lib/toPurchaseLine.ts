import type { PurchaseScan } from "@/services/purchaseService";
import type { PurchaseLine } from "./purchaseTypes";

/** A scanned or searched item as a new grid row: quantity 1 at this supplier's last rate, discount and MRP. */
export function toPurchaseLine({ item, lot }: PurchaseScan): PurchaseLine {
  const last = item.last_purchase;
  return {
    key: crypto.randomUUID(),
    item_master_id: item.item_master_id,
    item_name: item.item_name,
    item_barcode: item.item_barcode ?? item.item_master_product_code ?? "",
    item_category_name: item.item_category_name ?? "",
    item_hsn: item.item_hsn ?? "",
    item_unit_name: item.item_unit_name ?? "",
    item_tax_master_id: item.item_tax_master_id ?? "",
    gst_rate: item.gst_rate ?? "0",
    item_child_qty: "1",
    item_child_free_qty: "",
    item_child_purchase_rate: lot?.item_child_purchase_rate ?? last?.item_child_purchase_rate ?? item.last_rate_any_supplier ?? "",
    item_child_mrp: lot?.item_child_mrp ?? last?.item_child_mrp ?? item.item_default_mrp ?? "",
    discount_pct: last?.discount_pct ?? "",
    batch_no: lot?.batch_no ?? "",
    mfg_date: lot?.mfg_date ?? "",
    expiry_date: lot?.expiry_date ?? "",
    item_child_barcode_id: lot?.item_child_barcode_id ?? "",
    purchase_challan_register_details_id: "",
    item_is_batch_tracked: item.item_is_batch_tracked,
    item_is_expiry_tracked: item.item_is_expiry_tracked,
  };
}

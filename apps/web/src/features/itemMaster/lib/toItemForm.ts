import type { ItemDetail } from "@/services/itemMasterService";
import type { ItemForm } from "./itemFormTypes";

/** A saved item (GET /item-masters/:id) as the form. */
export function toItemForm(item: ItemDetail): ItemForm {
  const primary = item.barcodes.find((b) => b.is_primary) ?? item.barcodes[0];
  return {
    item_name: item.item_name,
    item_master_product_code: item.item_master_product_code ?? "",
    item_print_name: item.item_print_name ?? "",
    item_alias: item.item_alias ?? "",
    barcode: primary?.item_barcode ?? "",
    tracking: item.item_tracking_type,
    bundle: item.bundle_components.map((c) => ({
      key: crypto.randomUUID(),
      item_master_id: c.component_item_master_id,
      item_name: c.item_name ?? "",
      qty: c.component_qty,
    })),
    parent_item_master_id: item.parent_item_master_id ?? "",
    parent_item_name: item.parent_item_name ?? "",
    item_hsn: item.item_hsn ?? "",
    item_tax_master_id: item.item_tax_master_id,
    tax_exempt: item.item_gst_treatment !== "taxable",
    item_unit_id: item.item_unit_id,
    item_size: item.item_size ? String(Number.parseFloat(item.item_size)) : "",
    item_size_unit_id: item.item_size_unit_id ?? "",
    item_case_size: item.item_case_size ? String(Number.parseFloat(item.item_case_size)) : "",
    item_case_unit_id: item.item_case_unit_id ?? "",
    item_category_id: item.item_category_id ?? "",
    item_group_id: item.item_group_id ?? "",
    item_sub_group_id: item.item_sub_group_id ?? "",
    secondary: item.secondary_categories.map((link) => ({
      key: link.id,
      item_category_id: link.item_category_id,
      item_group_id: link.item_group_id ?? "",
      item_sub_group_id: link.item_sub_group_id ?? "",
    })),
    item_desc: item.item_desc ?? "",
    item_ingredients_text: item.item_ingredients_text ?? "",
  };
}

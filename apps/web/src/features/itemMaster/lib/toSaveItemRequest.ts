import type { SaveItemRequest } from "@/services/itemMasterService";
import type { ItemForm } from "./itemFormTypes";

type SaveContext = { itemTypeId: string; version?: number };

/** Text fields sent only when filled in. */
const OPTIONAL_TEXT = [
  "item_print_name",
  "item_alias",
  "item_master_product_code",
  "item_size",
  "item_size_unit_id",
  "item_category_id",
  "item_group_id",
  "item_sub_group_id",
  "item_hsn",
  "item_case_size",
  "item_case_unit_id",
  "item_desc",
  "item_ingredients_text",
] as const;

/**
 * The form as POST /item-masters (new) or PATCH /item-masters/:id (edit, with `version`; barcodes are
 * added separately there). Size and case units are only sent with their quantity.
 */
export function toSaveItemRequest(form: ItemForm, { itemTypeId, version }: SaveContext): SaveItemRequest {
  const request: SaveItemRequest = {
    item_name: form.item_name.trim(),
    item_unit_id: form.item_unit_id,
    item_type_id: itemTypeId,
    item_tax_master_id: form.item_tax_master_id,
    item_gst_treatment: form.tax_exempt ? "exempt" : "taxable",
    item_tracking_type: form.tracking,
    secondary_categories: form.secondary
      .filter((row) => row.item_category_id)
      .map((row) => ({
        item_category_id: row.item_category_id,
        ...(row.item_group_id ? { item_group_id: row.item_group_id } : {}),
        ...(row.item_sub_group_id ? { item_sub_group_id: row.item_sub_group_id } : {}),
      })),
  };
  for (const field of OPTIONAL_TEXT) {
    const value = form[field].trim();
    if (value) request[field] = value;
  }
  if (!form.item_size.trim()) delete request.item_size_unit_id;
  if (!form.item_case_size.trim()) delete request.item_case_unit_id;
  if (form.tracking === "hybrid") {
    request.bundle_components = form.bundle.map((row) => ({ component_item_master_id: row.item_master_id, component_qty: row.qty.trim() || "1" }));
  }
  if (version === undefined) {
    if (form.parent_item_master_id) request.parent_item_master_id = form.parent_item_master_id;
    if (form.barcode.trim()) request.barcodes = [form.barcode.trim()];
  } else {
    request.parent_item_master_id = form.parent_item_master_id || null;
    request.version = version;
  }
  return request;
}

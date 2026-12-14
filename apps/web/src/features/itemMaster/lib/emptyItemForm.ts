import type { ItemForm } from "./itemFormTypes";

/** A blank New SKU form: simple tracking, taxable. */
export function emptyItemForm(): ItemForm {
  return {
    item_name: "",
    item_master_product_code: "",
    item_print_name: "",
    item_alias: "",
    barcode: "",
    tracking: "simple",
    bundle: [],
    parent_item_master_id: "",
    parent_item_name: "",
    item_hsn: "",
    item_tax_master_id: "",
    tax_exempt: false,
    item_unit_id: "",
    item_size: "",
    item_size_unit_id: "",
    item_case_size: "",
    item_case_unit_id: "",
    item_category_id: "",
    item_group_id: "",
    item_sub_group_id: "",
    secondary: [],
    item_desc: "",
    item_ingredients_text: "",
  };
}

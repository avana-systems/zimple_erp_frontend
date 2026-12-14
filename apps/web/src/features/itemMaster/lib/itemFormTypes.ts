import type { ItemImageView, ItemTrackingType } from "@zimple/shared";

/** A secondary category row ("Map Item to Another Category / Sub-Group"). */
export type CategoryRow = { key: string; item_category_id: string; item_group_id: string; item_sub_group_id: string };

/** A bundle component of a Hybrid item. */
export type BundleRow = { key: string; item_master_id: string; item_name: string; qty: string };

/** A pack shot picked before the item is saved; uploaded right after saving. */
export type QueuedImage = { key: string; file: File; view: ItemImageView; previewUrl: string };

/** The item form as typed: every field a string so inputs stay controlled. */
export type ItemForm = {
  item_name: string;
  item_master_product_code: string;
  item_print_name: string;
  item_alias: string;
  barcode: string;
  tracking: ItemTrackingType;
  bundle: BundleRow[];
  parent_item_master_id: string;
  parent_item_name: string;
  item_hsn: string;
  item_tax_master_id: string;
  tax_exempt: boolean;
  item_unit_id: string;
  item_size: string;
  item_size_unit_id: string;
  item_case_size: string;
  item_case_unit_id: string;
  item_category_id: string;
  item_group_id: string;
  item_sub_group_id: string;
  secondary: CategoryRow[];
  item_desc: string;
  item_ingredients_text: string;
};

export type ItemFormPatch = Partial<ItemForm>;

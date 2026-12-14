import type { ItemImageView, ItemTrackingType } from "@zimple/shared";
import { API_ENDPOINTS } from "./apiConstants";
import type { Paginated } from "./apiTypes";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

/** A card in the Item Catalog panel (GET /item-masters/catalog). */
export type CatalogItem = {
  id: string;
  item_name: string;
  item_master_product_code: string | null;
  item_tracking_type: ItemTrackingType;
  is_active: boolean;
  item_default_mrp: string | null;
  item_default_sales_rate: string | null;
  item_hsn: string | null;
  category_path: string | null;
  item_unit_name: string;
  primary_barcode: string | null;
  on_hand: string;
};

/** GET /item-masters/catalog/summary: header count and category chips. */
export type CatalogSummary = {
  active_skus: number;
  active_skus_in_stock: number;
  categories: { item_category_id: string | null; item_category_name: string | null; item_count: number }[];
};

export type ItemImage = { id: string; image_view: ItemImageView; is_primary: boolean; file_name: string; file_size: number; url: string };

/** A secondary category tree of an item. */
export type CategoryLink = { item_category_id: string; item_group_id?: string | null; item_sub_group_id?: string | null };

export type Actor = { name: string; kind: string; designation: string | null } | null;

/** GET /item-masters/:id: the item form with display names, barcodes, links, images and compliance. */
export type ItemDetail = {
  id: string;
  version: number;
  item_name: string;
  item_print_name: string | null;
  item_alias: string | null;
  item_master_product_code: string | null;
  item_tracking_type: ItemTrackingType;
  item_type_id: string;
  item_unit_id: string;
  item_size: string | null;
  item_size_unit_id: string | null;
  item_case_size: string | null;
  item_case_unit_id: string | null;
  item_category_id: string | null;
  item_group_id: string | null;
  item_sub_group_id: string | null;
  item_hsn: string | null;
  item_tax_master_id: string;
  item_gst_treatment: "taxable" | "exempt" | "nil_rated" | "non_gst";
  item_desc: string | null;
  item_ingredients_text: string | null;
  parent_item_master_id: string | null;
  parent_item_name: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  barcodes: { id: string; item_barcode: string; is_primary: boolean }[];
  secondary_categories: (CategoryLink & { id: string })[];
  bundle_components: { component_item_master_id: string; component_qty: string; item_name?: string }[];
  images: ItemImage[];
  compliance: { einvoice_enabled: boolean; einvoice_ready: boolean; missing: string[] };
  created_by_actor: Actor;
  updated_by_actor: Actor;
};

/** POST /item-masters (and PATCH without barcodes, with version). */
export type SaveItemRequest = {
  item_name: string;
  item_print_name?: string;
  item_alias?: string;
  item_master_product_code?: string;
  item_unit_id: string;
  item_size?: string;
  item_size_unit_id?: string;
  item_type_id: string;
  item_category_id?: string;
  item_group_id?: string;
  item_sub_group_id?: string;
  item_hsn?: string;
  item_tax_master_id: string;
  item_gst_treatment: "taxable" | "exempt";
  item_case_size?: string;
  item_case_unit_id?: string;
  item_desc?: string;
  item_ingredients_text?: string;
  item_tracking_type: ItemTrackingType;
  bundle_components?: { component_item_master_id: string; component_qty: string }[];
  parent_item_master_id?: string | null;
  secondary_categories: CategoryLink[];
  barcodes?: string[];
  version?: number;
};

export type BarcodeCheck = { valid: boolean; symbology: string; check_digit_valid: boolean | null; in_use: boolean; used_by: { item_master_id: string; item_name: string } | null };
export type HsnCheck = { valid: boolean; code: string; message?: string; description?: string; master: { item_tax_master_id: string | null } | null };

export type ItemType = { id: string; item_type_name: string; is_stock_tracked: boolean | null; is_active: boolean };
export type ItemGroup = { id: string; item_group_name: string; item_category_id: string; is_active: boolean };
export type ItemSubGroup = { id: string; item_sub_group_name: string; item_group_id: string; is_active: boolean };

type CatalogQuery = { search?: string; item_category_id?: string; pageSize: number };

/** Item Master page: catalog, the item form, checks, images, duplicate and drafts. */
export const itemMasterService = {
  catalog: (params: CatalogQuery, signal?: AbortSignal) =>
    unwrap<Paginated<CatalogItem>>(axiosInstance.get(API_ENDPOINTS.inventory.catalog, { params, signal })),
  catalogSummary: () => unwrap<CatalogSummary>(axiosInstance.get(API_ENDPOINTS.inventory.catalogSummary)),

  detail: (id: string) => unwrap<ItemDetail>(axiosInstance.get(API_ENDPOINTS.inventory.item(id))),
  create: (body: SaveItemRequest) => unwrap<ItemDetail>(axiosInstance.post(API_ENDPOINTS.inventory.items, body)),
  update: (id: string, body: SaveItemRequest) => unwrap<ItemDetail>(axiosInstance.patch(API_ENDPOINTS.inventory.item(id), body)),
  duplicateAsVariant: (id: string) => unwrap<ItemDetail>(axiosInstance.post(API_ENDPOINTS.inventory.duplicate(id), { as_variant: true })),

  skuSuggestion: (itemName: string, categoryId?: string) =>
    unwrap<{ item_master_product_code: string }>(
      axiosInstance.get(API_ENDPOINTS.inventory.skuSuggestion, { params: { item_name: itemName, ...(categoryId ? { item_category_id: categoryId } : {}) } }),
    ),
  barcodeCheck: (code: string, excludeItemId?: string, signal?: AbortSignal) =>
    unwrap<BarcodeCheck>(axiosInstance.get(API_ENDPOINTS.inventory.barcodeCheck(code), { params: excludeItemId ? { exclude_item_id: excludeItemId } : {}, signal })),
  addBarcode: (id: string, barcode: string) => unwrap<unknown>(axiosInstance.post(API_ENDPOINTS.inventory.barcodes(id), { item_barcode: barcode, is_primary: true })),
  generateBarcode: (id: string) => unwrap<unknown>(axiosInstance.post(API_ENDPOINTS.inventory.generateBarcode(id), {})),
  hsnVerify: (code: string) => unwrap<HsnCheck>(axiosInstance.get(API_ENDPOINTS.inventory.hsnVerify(code))),

  uploadImage: (id: string, file: File, view: ItemImageView) => {
    const form = new FormData();
    form.append("file", file);
    form.append("image_view", view);
    // The instance defaults to JSON, which would make axios serialise the FormData; multipart keeps the file.
    return unwrap<ItemImage>(axiosInstance.post(API_ENDPOINTS.inventory.images(id), form, { headers: { "Content-Type": "multipart/form-data" } }));
  },
  setPrimaryImage: (id: string, imageId: string) => unwrap<ItemImage>(axiosInstance.patch(API_ENDPOINTS.inventory.image(id, imageId), { is_primary: true })),
  removeImage: (id: string, imageId: string) => unwrap<unknown>(axiosInstance.delete(API_ENDPOINTS.inventory.image(id, imageId))),

  saveDraft: (body: { item_master_id?: string; draft_title?: string; payload: Record<string, unknown> }) =>
    unwrap<{ id: string }>(axiosInstance.post(API_ENDPOINTS.inventory.drafts, body)),

  types: () => unwrap<ItemType[]>(axiosInstance.get(API_ENDPOINTS.inventory.types)),
  // The list endpoints refuse ?item_category_id / ?item_group_id (whitelist validation), so these load all and callers filter.
  groups: () => unwrap<ItemGroup[]>(axiosInstance.get(API_ENDPOINTS.inventory.groups)),
  subGroups: () => unwrap<ItemSubGroup[]>(axiosInstance.get(API_ENDPOINTS.inventory.subGroups)),
};

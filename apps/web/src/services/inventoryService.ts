import { API_ENDPOINTS } from "./apiConstants";
import type { Paginated } from "./apiTypes";
import { axiosInstance } from "./axiosInstance";
import { unwrap } from "./unwrap";

export type Item = {
  id: string;
  item_name: string;
  item_print_name: string | null;
  item_master_product_code: string | null;
  item_unit_id: string;
  item_category_id: string | null;
  item_hsn_id: string | null;
  item_tax_master_id: string;
  item_default_mrp: string | null;
  item_default_sales_rate: string | null;
  barcodes?: { item_barcode: string; is_primary: boolean }[];
};

export type ItemCategory = { id: string; item_category_name: string; is_active: boolean };
export type ItemTax = { id: string; item_tax_name: string; item_tax_rate: string; item_cess_rate: string | null };
export type ItemHsn = { id: string; item_hsn: string };
export type ItemUnit = { id: string; item_unit_name: string; item_unit_uqc_code: string | null; item_unit_decimals: number | null };

export const inventoryService = {
  /** One item with its barcodes (unit, HSN and GST slab ids). */
  item: (id: string) => unwrap<Item>(axiosInstance.get(API_ENDPOINTS.inventory.item(id))),

  itemsInCategory: async (categoryId: string) =>
    (await unwrap<Paginated<Item>>(axiosInstance.get(API_ENDPOINTS.inventory.items, { params: { item_category_id: categoryId } }))).data,

  categories: () => unwrap<ItemCategory[]>(axiosInstance.get(API_ENDPOINTS.inventory.categories)),
  taxes: () => unwrap<ItemTax[]>(axiosInstance.get(API_ENDPOINTS.inventory.taxes)),
  hsns: () => unwrap<ItemHsn[]>(axiosInstance.get(API_ENDPOINTS.inventory.hsns)),
  units: () => unwrap<ItemUnit[]>(axiosInstance.get(API_ENDPOINTS.inventory.units)),
};

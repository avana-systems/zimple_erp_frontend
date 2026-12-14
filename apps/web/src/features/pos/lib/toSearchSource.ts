import type { ProductSearchResult } from "@/services/posService";
import type { CartLineSource } from "./cartLineSource";

/**
 * A product search result as a cart line source. When `scanned` is a lot's own barcode, that lot is pinned;
 * otherwise the earliest-expiry lot is shown and the backend picks lots on save.
 */
export function toSearchSource(result: ProductSearchResult, scanned?: string): CartLineSource {
  const scannedLot = scanned ? result.lots?.find((lot) => lot.item_child_barcode === scanned) : undefined;
  const lot = scannedLot ?? result.lots?.[0];
  return {
    itemId: result.item_master_id,
    qty: 1,
    code: result.item_barcode ?? result.item_master_product_code,
    lot: lot
      ? { id: lot.item_child_barcode_id, code: lot.item_child_barcode, expiry: lot.expiry_date, mrp: lot.item_child_mrp ?? result.item_default_mrp, rate: lot.item_child_sales_rate ?? result.item_default_sales_rate }
      : null,
    pinLot: !!scannedLot,
  };
}

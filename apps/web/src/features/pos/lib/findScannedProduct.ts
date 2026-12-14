import type { ProductSearchResult } from "@/services/posService";

/** The search result a scanned code belongs to: exact barcode, product code or lot barcode; else the only result. */
export function findScannedProduct(results: ProductSearchResult[], code: string): ProductSearchResult | undefined {
  return (
    results.find(
      (r) => r.item_barcode === code || r.item_master_product_code === code || r.lots?.some((lot) => lot.item_child_barcode === code),
    ) ?? (results.length === 1 ? results[0] : undefined)
  );
}

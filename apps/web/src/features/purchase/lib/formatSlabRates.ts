import { formatQty } from "@/features/pos/lib/formatQty";
import type { TaxSlab } from "@/services/purchaseService";

/** The rates in a settlement label, halved for CGST / SGST: "(2.5% + 9%)"; "(0%)" with nothing billed. */
export function formatSlabRates(slabs: TaxSlab[] | undefined, half: boolean): string {
  const rates = (slabs ?? []).map((slab) => Number.parseFloat(slab.gst_rate) || 0).filter((rate) => rate > 0);
  if (rates.length === 0) return "(0%)";
  return `(${rates.map((rate) => `${formatQty(half ? rate / 2 : rate)}%`).join(" + ")})`;
}

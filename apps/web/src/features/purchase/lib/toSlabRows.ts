import { POS_DEFAULT_TAX_SLABS, toPaise } from "@zimple/shared";
import type { TaxSlab } from "@/services/purchaseService";

/** Taxable value per GST rate (paise), lowest rate first; the default slabs show even at ₹0.00. */
export function toSlabRows(slabs: TaxSlab[] | undefined): { rate: number; taxablePaise: number }[] {
  const rows = new Map<number, number>(POS_DEFAULT_TAX_SLABS.map((rate) => [rate, 0]));
  for (const slab of slabs ?? []) {
    const rate = Number.parseFloat(slab.gst_rate) || 0;
    rows.set(rate, (rows.get(rate) ?? 0) + toPaise(slab.taxable_value));
  }
  return [...rows.entries()].sort(([a], [b]) => a - b).map(([rate, taxablePaise]) => ({ rate, taxablePaise }));
}

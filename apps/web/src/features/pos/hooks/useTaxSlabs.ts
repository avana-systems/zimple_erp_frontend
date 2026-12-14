"use client";

import { useMemo } from "react";
import { POS_DEFAULT_TAX_SLABS } from "@zimple/shared";
import { useBillTotals } from "./useBillTotals";

/** GST collected per slab (rate % → tax in paise), lowest rate first; the default slabs show even at ₹0.00. */
export function useTaxSlabs() {
  const { lines } = useBillTotals();
  return useMemo(() => {
    const slabs = new Map<number, number>(POS_DEFAULT_TAX_SLABS.map((rate) => [rate, 0]));
    for (const { line, tax } of lines) slabs.set(line.gstRate, (slabs.get(line.gstRate) ?? 0) + tax.cgst + tax.sgst + tax.igst);
    return [...slabs.entries()].sort(([a], [b]) => a - b).map(([rate, taxPaise]) => ({ rate, taxPaise }));
  }, [lines]);
}

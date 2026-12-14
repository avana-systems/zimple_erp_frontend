"use client";

import { CircleCheck } from "lucide-react";
import { formatRupees, POS_TEXT } from "@zimple/shared";
import { usePosCounter } from "../hooks/usePosCounter";
import { useTaxSlabs } from "../hooks/useTaxSlabs";

/** GST collected per slab, and the counter's receipt printer, under the cart. */
export function TaxSlabStrip() {
  const slabs = useTaxSlabs();
  const printer = usePosCounter().data?.receipt_printer;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-secondary px-3 py-2 text-3xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold text-muted-foreground">{POS_TEXT.taxSlabs}:</span>
        {slabs.map((slab) => (
          <span key={slab.rate} className="rounded bg-white px-1.5 py-0.5 font-semibold text-foreground">
            {slab.rate}% : {formatRupees(slab.taxPaise)}
          </span>
        ))}
      </div>
      {printer && (
        <span className="flex items-center gap-1 text-muted-foreground">
          {POS_TEXT.printer}: <span className="font-semibold text-foreground">{printer}</span>
          <span className="flex items-center gap-0.5 font-semibold text-success">
            <CircleCheck aria-hidden className="size-3" />
            {POS_TEXT.printerReady}
          </span>
        </span>
      )}
    </div>
  );
}

"use client";

import { Minus, Plus } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import type { CartLine } from "../lib/posTypes";

/** − qty + with the unit; loose units (kg, litres) accept decimals. Quantity never drops below one step. */
export function QtyStepper({ line, onChange }: { line: CartLine; onChange: (qty: number) => void }) {
  const step = 1;
  const decimals = Math.min(line.unitDecimals, 3);

  return (
    <div className="flex items-center gap-1 rounded-md bg-secondary px-1 py-0.5">
      <button type="button" aria-label={POS_TEXT.decreaseQty} onClick={() => onChange(Math.max(step, line.qty - step))} className="flex size-5 items-center justify-center rounded text-foreground hover:bg-muted">
        <Minus aria-hidden className="size-3" />
      </button>
      <input
        id={`${POS_ELEMENT_IDS.qtyPrefix}${line.key}`}
        aria-label={`${POS_TEXT.quantity}: ${line.name}`}
        inputMode={decimals ? "decimal" : "numeric"}
        value={line.qty}
        onChange={(e) => {
          const qty = Number.parseFloat(e.target.value);
          if (Number.isFinite(qty) && qty > 0) onChange(decimals ? Number.parseFloat(qty.toFixed(decimals)) : Math.round(qty));
        }}
        onFocus={(e) => e.target.select()}
        className="w-9 bg-transparent text-center text-xs font-bold text-foreground outline-none"
      />
      <button type="button" aria-label={POS_TEXT.increaseQty} onClick={() => onChange(line.qty + step)} className="flex size-5 items-center justify-center rounded text-foreground hover:bg-muted">
        <Plus aria-hidden className="size-3" />
      </button>
      <span className="pr-1 text-3xs text-muted-foreground">{line.unit}</span>
    </div>
  );
}

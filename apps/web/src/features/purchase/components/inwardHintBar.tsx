import { Keyboard } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { PosKbd } from "@/features/pos/components/posKbd";
import { formatQty } from "@/features/pos/lib/formatQty";

/** Keyboard hints, free promotional quantity and total billed units, under the grid. */
export function InwardHintBar({ freeQty, billedQty }: { freeQty: number; billedQty: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-3 py-2 text-3xs text-muted-foreground">
      <span className="flex flex-wrap items-center gap-1">
        <Keyboard aria-hidden className="size-3.5" />
        {PURCHASE_TEXT.hintPress} <PosKbd>Ins</PosKbd> {PURCHASE_TEXT.hintAddRow} <PosKbd>Tab</PosKbd> {PURCHASE_TEXT.hintCycle} <PosKbd>F4</PosKbd> {PURCHASE_TEXT.hintQty}
      </span>
      <span className="flex gap-4">
        <span>
          {PURCHASE_TEXT.freeQty}: <span className="font-semibold text-foreground">{formatQty(freeQty)} {PURCHASE_TEXT.pcs}</span>
        </span>
        <span>
          {PURCHASE_TEXT.totalBilledUnits}: <span className="font-semibold text-foreground">{formatQty(billedQty)} {PURCHASE_TEXT.pcs}</span>
        </span>
      </span>
    </div>
  );
}

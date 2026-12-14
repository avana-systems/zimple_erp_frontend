import { Keyboard } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { formatQty } from "../lib/formatQty";
import { PosKbd } from "./posKbd";

/** Keyboard hints and the total billed units, under the cart lines. */
export function CartHintBar({ units }: { units: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-border px-3 py-2 text-3xs text-muted-foreground">
      <span className="flex flex-wrap items-center gap-1">
        <Keyboard aria-hidden className="size-3.5" />
        {POS_TEXT.cartHintPress} <PosKbd>Ins</PosKbd> {POS_TEXT.cartHintAddRow} <PosKbd>Tab</PosKbd> {POS_TEXT.cartHintCycle} <PosKbd>F4</PosKbd> {POS_TEXT.cartHintQty}
      </span>
      <span>
        {POS_TEXT.totalBilledUnits}: <span className="font-semibold text-foreground">{formatQty(units)} {POS_TEXT.pcs}</span>
      </span>
    </div>
  );
}

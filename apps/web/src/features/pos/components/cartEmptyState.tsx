import { CirclePlus, ScanBarcode, ShoppingCart, Sprout } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";

type CartEmptyStateProps = { onScan: () => void; onManualRow: () => void; onFastPick: () => void };

/** "Cart is Empty" with Scan Barcode [F2], Add Manual Row [Ins] and Fast Pick Produce [Alt+P]. */
export function CartEmptyState({ onScan, onManualRow, onFastPick }: CartEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted text-primary">
        <ShoppingCart aria-hidden className="size-6" />
      </span>
      <p className="font-heading text-base font-semibold text-foreground">{POS_TEXT.cartEmptyTitle}</p>
      <p className="text-xs text-muted-foreground">{POS_TEXT.cartEmptyHint}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={onScan} className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong">
          <ScanBarcode aria-hidden className="size-3.5" />
          {POS_TEXT.scanBarcode} [F2]
        </button>
        <button type="button" onClick={onManualRow} className="flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted">
          <CirclePlus aria-hidden className="size-3.5" />+ {POS_TEXT.addManualRow} [Ins]
        </button>
      </div>
      <button type="button" onClick={onFastPick} className="flex items-center gap-1.5 rounded-md bg-mint/40 px-3 py-1.5 text-2xs font-semibold text-foreground hover:bg-mint/60">
        <Sprout aria-hidden className="size-3.5 text-success" />
        {POS_TEXT.fastPickProduce} [Alt+P]
      </button>
    </div>
  );
}

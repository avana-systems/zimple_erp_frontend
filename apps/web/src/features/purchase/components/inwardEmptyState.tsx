import { Archive, CirclePlus, FileInput, ScanBarcode } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";

type InwardEmptyStateProps = { onScan: () => void; onManualRow: () => void; onImport: () => void };

/** "No Inward Items Added Yet" with Scan Barcode [F2], Add Manual Row [Ins] and Import from PO / GRN. */
export function InwardEmptyState({ onScan, onManualRow, onImport }: InwardEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted text-primary">
        <Archive aria-hidden className="size-6" />
      </span>
      <p className="font-heading text-base font-semibold text-foreground">{PURCHASE_TEXT.emptyTitle}</p>
      <p className="max-w-md text-xs leading-5 text-muted-foreground">{PURCHASE_TEXT.emptyHint}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={onScan} className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong">
          <ScanBarcode aria-hidden className="size-3.5" />
          {PURCHASE_TEXT.scanBarcode} [F2]
        </button>
        <button type="button" onClick={onManualRow} className="flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted">
          <CirclePlus aria-hidden className="size-3.5" />+ {PURCHASE_TEXT.addManualRow} [Ins]
        </button>
      </div>
      <button type="button" onClick={onImport} className="flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted">
        <FileInput aria-hidden className="size-3.5 text-primary" />
        {PURCHASE_TEXT.importFromPoGrn}
      </button>
    </div>
  );
}

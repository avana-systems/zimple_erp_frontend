import { Plus, Store } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";

/** Dashed "No Supplier Selected" box with the Add New Supplier button. */
export function NoSupplierCard({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-border px-3 py-4 text-center">
      <Store aria-hidden className="size-5 text-muted-foreground" />
      <p className="text-xs font-semibold text-foreground">{PURCHASE_TEXT.noSupplierTitle}</p>
      <p className="text-3xs leading-4 text-muted-foreground">{PURCHASE_TEXT.noSupplierHint}</p>
      <button type="button" onClick={onAdd} className="mt-1.5 flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-2xs font-semibold text-primary hover:bg-border">
        <Plus aria-hidden className="size-3" />
        {PURCHASE_TEXT.addNewSupplier}
      </button>
    </div>
  );
}

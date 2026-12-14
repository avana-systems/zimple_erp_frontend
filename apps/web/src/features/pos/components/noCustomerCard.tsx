import { Plus, UserRoundX } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";

/** Dashed "No Customer Selected" box with the Add New Customer button. */
export function NoCustomerCard({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-border px-3 py-4 text-center">
      <UserRoundX aria-hidden className="size-5 text-muted-foreground" />
      <p className="text-xs font-semibold text-foreground">{POS_TEXT.noCustomerTitle}</p>
      <p className="text-3xs leading-4 text-muted-foreground">{POS_TEXT.noCustomerHint}</p>
      <button type="button" onClick={onAdd} className="mt-1.5 flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-2xs font-semibold text-primary hover:bg-border">
        <Plus aria-hidden className="size-3" />
        {POS_TEXT.addNewCustomer}
      </button>
    </div>
  );
}

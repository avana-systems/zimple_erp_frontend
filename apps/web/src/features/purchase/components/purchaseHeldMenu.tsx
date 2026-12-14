"use client";

import { useState } from "react";
import { History } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { usePurchaseHeldBills } from "../hooks/usePurchaseHeldBills";
import { ToolbarButton } from "./toolbarButton";

/** "Recall Held Bills (n)" with the held bills at this location; picking one loads it. */
export function PurchaseHeldMenu({ onRecall, disabled }: { onRecall: (ref: string) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const held = usePurchaseHeldBills().data;
  const bills = held?.items ?? [];

  return (
    <div className="relative">
      <ToolbarButton aria-expanded={open} disabled={disabled} onClick={() => setOpen((v) => !v)}>
        <History aria-hidden className="size-3.5" />
        {PURCHASE_TEXT.recallHeld}
        <span className="rounded bg-muted px-1 text-3xs font-bold text-primary-strong">{held?.count ?? 0}</span>
      </ToolbarButton>
      {open && (
        <ul className="absolute right-0 z-20 mt-1 w-64 rounded-lg border border-border bg-white py-1 shadow-lg">
          {bills.length === 0 && <li className="px-3 py-2 text-2xs text-muted-foreground">{PURCHASE_TEXT.noHeld}</li>}
          {bills.map((bill) => (
            <li key={bill.pending_bill_ref}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onRecall(bill.pending_bill_ref);
                }}
                className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary"
              >
                <span className="text-xs font-semibold text-foreground">{bill.pending_bill_name ?? bill.supplier_name ?? bill.pending_bill_ref.slice(0, 8)}</span>
                <span className="text-3xs text-muted-foreground">{PURCHASE_TEXT.heldSummary(bill.line_count, formatAmount(bill.approx_total))}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

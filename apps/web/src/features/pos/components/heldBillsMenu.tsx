"use client";

import { useState } from "react";
import { ListRestart } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { useHeldBills } from "../hooks/useHeldBills";
import { formatAmount } from "../lib/formatAmount";

/** "Recall Held Bill (n)" button with a list of this counter's held bills; picking one loads it. */
export function HeldBillsMenu({ onRecall, disabled }: { onRecall: (ref: string) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const held = useHeldBills().data ?? [];

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-3xs font-semibold text-foreground hover:bg-secondary disabled:opacity-50"
      >
        <ListRestart aria-hidden className="size-3" />
        {POS_TEXT.recallHeld(held.length)}
      </button>
      {open && (
        <ul className="absolute right-0 z-20 mt-1 w-64 rounded-lg border border-border bg-white py-1 shadow-lg">
          {held.length === 0 && <li className="px-3 py-2 text-2xs text-muted-foreground">{POS_TEXT.noHeld}</li>}
          {held.map((bill) => (
            <li key={bill.pending_bill_ref}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onRecall(bill.pending_bill_ref);
                }}
                className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary"
              >
                <span className="text-xs font-semibold text-foreground">{bill.pending_bill_name ?? bill.pending_bill_ref.slice(0, 8)}</span>
                <span className="text-3xs text-muted-foreground">{POS_TEXT.heldSummary(bill.line_count, formatAmount(bill.total))}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

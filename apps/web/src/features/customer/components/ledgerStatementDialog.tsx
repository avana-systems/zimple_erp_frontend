"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { Skeleton } from "@/components/layout/skeleton";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { toApiError } from "@/services/toApiError";
import { useCustomerStatement } from "../hooks/useCustomerStatement";

type LedgerStatementDialogProps = { customerId: string; customerName: string; onClose: () => void };

/** "Ledger Statement": bills (Dr), payments / receipts / returns (Cr) with the running balance, for this financial year. */
export function LedgerStatementDialog({ customerId, customerName, onClose }: LedgerStatementDialogProps) {
  const statement = useCustomerStatement(customerId, true);
  const ref = useRef<HTMLDialogElement>(null);
  const data = statement.data;

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={(e) => {
        // Close here and keep Esc away from the page's Cancel / Reset shortcut.
        if (e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        ref.current?.close();
      }}
      aria-label={CUSTOMER_TEXT.statementTitle} className="m-auto w-full max-w-3xl rounded-xl p-0 backdrop:bg-black/40">
      <header className="flex items-start justify-between gap-3 border-b border-muted px-5 py-4">
        <div>
          <h2 className="font-heading text-base font-semibold text-foreground">
            {CUSTOMER_TEXT.statementTitle} · {customerName}
          </h2>
          {data && <p className="text-2xs text-muted-foreground">{CUSTOMER_TEXT.statementPeriod(data.from, data.to)}</p>}
        </div>
        <button type="button" aria-label={CUSTOMER_TEXT.close} onClick={() => ref.current?.close()} className="rounded p-1 text-muted-foreground hover:bg-secondary">
          <X aria-hidden className="size-4" />
        </button>
      </header>
      <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
        {statement.isPending && <Skeleton className="h-40 rounded-lg" />}
        {statement.error && <p className="text-2xs text-destructive">{toApiError(statement.error).message}</p>}
        {data && (
          <table className="w-full text-left text-2xs">
            <thead className="bg-secondary text-3xs font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-2 py-1.5">Date</th>
                <th className="px-2 py-1.5">Particulars</th>
                <th className="px-2 py-1.5">Ref</th>
                <th className="px-2 py-1.5 text-right">Debit</th>
                <th className="px-2 py-1.5 text-right">Credit</th>
                <th className="px-2 py-1.5 text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-muted">
                <td className="px-2 py-1.5" colSpan={5}>{CUSTOMER_TEXT.statementOpening}</td>
                <td className="px-2 py-1.5 text-right font-semibold">{formatAmount(data.opening_balance)}</td>
              </tr>
              {data.entries.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-2 py-4 text-center text-muted-foreground">{CUSTOMER_TEXT.statementEmpty}</td>
                </tr>
              )}
              {data.entries.map((entry, index) => (
                <tr key={`${entry.reference}-${index}`} className="border-b border-muted">
                  <td className="px-2 py-1.5 whitespace-nowrap">{entry.entry_date}</td>
                  <td className="px-2 py-1.5">{entry.particulars}</td>
                  <td className="px-2 py-1.5">{entry.reference ?? "—"}</td>
                  <td className="px-2 py-1.5 text-right">{Number(entry.debit) ? formatAmount(entry.debit) : ""}</td>
                  <td className="px-2 py-1.5 text-right">{Number(entry.credit) ? formatAmount(entry.credit) : ""}</td>
                  <td className="px-2 py-1.5 text-right font-semibold">{formatAmount(entry.balance)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <td className="px-2 py-2" colSpan={3}>{CUSTOMER_TEXT.statementClosing}</td>
                <td className="px-2 py-2 text-right">{formatAmount(data.total_debit)}</td>
                <td className="px-2 py-2 text-right">{formatAmount(data.total_credit)}</td>
                <td className="px-2 py-2 text-right text-primary">{formatAmount(data.closing_balance)}</td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </dialog>
  );
}

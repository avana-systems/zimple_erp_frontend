import { PURCHASE_TEXT } from "@zimple/shared";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import type { SupplierPanel } from "@/services/purchaseService";

/** LEDGER BALANCE with the credit limit and payment terms; ₹0.00 and "--" until a supplier is chosen. */
export function LedgerBalanceBox({ supplier }: { supplier: SupplierPanel | undefined }) {
  const limit = supplier?.credit.limit;
  return (
    <div className="flex items-end justify-between gap-2 rounded-lg bg-secondary px-3 py-2.5">
      <div className="flex flex-col gap-1">
        <span className="text-3xs font-semibold text-foreground">{PURCHASE_TEXT.ledgerBalance}</span>
        <span className="font-heading text-sm font-bold text-foreground">
          {formatAmount(supplier?.ledger.balance ?? 0)}
          {supplier && <span className="ml-1 text-3xs font-semibold text-muted-foreground">{supplier.ledger.balance_type}</span>}
        </span>
      </div>
      <div className="flex flex-col items-end gap-1 text-3xs text-muted-foreground">
        <span className={supplier?.credit.over_limit ? "font-semibold text-destructive" : undefined}>
          {PURCHASE_TEXT.creditLimit}: {limit ? formatAmount(limit) : PURCHASE_TEXT.noValue}
        </span>
        <span>
          {PURCHASE_TEXT.terms}: {supplier?.payment_terms.label ?? PURCHASE_TEXT.noValue}
        </span>
      </div>
    </div>
  );
}

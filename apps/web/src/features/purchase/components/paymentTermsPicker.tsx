"use client";

import { PURCHASE_PAYMENT_MODES, PURCHASE_TEXT } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { cn } from "@/lib/utils/cn";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { PURCHASE_ELEMENT_IDS } from "../lib/purchaseElementIds";

/** PAYMENT / CREDIT TERMS (F9): Credit (Net n), Bank / NEFT, Cheque, Advance Adj.; bank and cheque take a reference. */
export function PaymentTermsPicker({ creditDays, disabled }: { creditDays: number | undefined; disabled: boolean }) {
  const { bill, dispatch } = usePurchaseBill();
  const needsReference = bill.paymentMode === "bank" || bill.paymentMode === "cheque";

  return (
    <div className="flex flex-col gap-2">
      <p className="text-3xs font-bold text-foreground">{PURCHASE_TEXT.paymentTerms}</p>
      <div role="radiogroup" aria-label={PURCHASE_TEXT.paymentTerms} className="grid grid-cols-2 gap-2">
        {PURCHASE_PAYMENT_MODES.map(({ mode, label }, index) => (
          <button
            key={mode}
            id={index === 0 ? PURCHASE_ELEMENT_IDS.terms : undefined}
            type="button"
            role="radio"
            aria-checked={bill.paymentMode === mode}
            disabled={disabled}
            onClick={() => dispatch({ type: "setHeader", patch: { paymentMode: mode } })}
            className={cn(
              "rounded-lg px-2 py-2 text-2xs font-medium",
              bill.paymentMode === mode && !disabled ? "bg-primary text-white" : "bg-secondary text-muted-foreground hover:bg-muted",
            )}
          >
            {mode === "credit" && creditDays ? PURCHASE_TEXT.creditNet(creditDays) : label}
          </button>
        ))}
      </div>
      {needsReference && !disabled && (
        <PosInput
          aria-label={PURCHASE_TEXT.paymentReference}
          placeholder={PURCHASE_TEXT.paymentReferencePlaceholder}
          maxLength={50}
          value={bill.paymentReference}
          onChange={(e) => dispatch({ type: "setHeader", patch: { paymentReference: e.target.value } })}
        />
      )}
    </div>
  );
}

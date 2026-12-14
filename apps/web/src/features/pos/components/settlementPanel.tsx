"use client";

import { BadgePercent, Ban, PauseCircle, Printer } from "lucide-react";
import { formatRupees, POS_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { useBillTotals } from "../hooks/useBillTotals";
import { usePosBill } from "../hooks/usePosBill";
import { useTaxSlabs } from "../hooks/useTaxSlabs";
import type { BillPayment } from "../lib/billPayment";
import { formatGstHalves } from "../lib/formatGstHalves";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import { NetPayableCard } from "./netPayableCard";
import { PaymentMethodPicker } from "./paymentMethodPicker";
import { PosPanelTitle } from "./posPanelTitle";
import { SettlementRow } from "./settlementRow";
import { TenderFields } from "./tenderFields";

type SettlementPanelProps = {
  payment: BillPayment;
  onPaymentChange: (payment: BillPayment) => void;
  onSave: () => void;
  onHold: () => void;
  onVoid: () => void;
  saving: boolean;
  busy: boolean;
  /** Why the bill can't be saved yet (shown under the button). */
  problem: string | null;
};

/** Bill summary (subtotal, discount, GST, rounding), net payable, payment method, tender and the save button. */
export function SettlementPanel({ payment, onPaymentChange, onSave, onHold, onVoid, saving, busy, problem }: SettlementPanelProps) {
  const { bill, dispatch } = usePosBill();
  const { totals, interState, units } = useBillTotals();
  const empty = bill.lines.length === 0;
  // Non-zero slabs on the bill, or the default slabs while the cart is empty.
  const gstRates = useTaxSlabs()
    .filter((slab) => slab.rate > 0 && (empty || slab.taxPaise > 0))
    .map((slab) => slab.rate);

  return (
    <Panel className="flex flex-col gap-3 p-3">
      <PosPanelTitle
        title={POS_TEXT.settlement}
        aside={<span className="text-3xs text-muted-foreground">{POS_TEXT.itemsUnits(bill.lines.length, units)}</span>}
      />

      <div className="flex flex-col gap-1.5">
        <SettlementRow label={POS_TEXT.subtotal} value={formatRupees(totals.taxable)} />
        <div className="flex items-center justify-between gap-2 text-2xs">
          <label htmlFor={POS_ELEMENT_IDS.billDiscount} className="flex items-center gap-1 text-success">
            <BadgePercent aria-hidden className="size-3.5" />
            {POS_TEXT.billDiscount}
          </label>
          <span className="flex items-center gap-1.5">
            <span className="relative">
              <input
                id={POS_ELEMENT_IDS.billDiscount}
                inputMode="decimal"
                aria-label={POS_TEXT.discountPct}
                value={bill.billDiscountPct || ""}
                placeholder="0"
                onChange={(e) => dispatch({ type: "setBillDiscount", pct: Math.min(100, Number.parseFloat(e.target.value.replace(/[^\d.]/g, "")) || 0) })}
                className="h-6 w-12 rounded border border-border bg-white pr-4 pl-1.5 text-right text-3xs outline-none focus:border-primary"
              />
              <span aria-hidden className="pointer-events-none absolute top-1/2 right-1.5 -translate-y-1/2 text-3xs text-muted-foreground">%</span>
            </span>
            <span className="font-semibold text-success">{totals.otherDiscounts ? `-${formatRupees(totals.otherDiscounts)}` : formatRupees(0)}</span>
          </span>
        </div>
        {interState ? (
          <SettlementRow label={`${POS_TEXT.igst} (${gstRates.map((rate) => `${rate}%`).join(" + ")})`} value={formatRupees(totals.igst)} />
        ) : (
          <>
            <SettlementRow label={`${POS_TEXT.cgst} (${formatGstHalves(gstRates)})`} value={formatRupees(totals.cgst)} />
            <SettlementRow label={`${POS_TEXT.sgst} (${formatGstHalves(gstRates)})`} value={formatRupees(totals.sgst)} />
          </>
        )}
        {totals.cess > 0 && <SettlementRow label={POS_TEXT.cess} value={formatRupees(totals.cess)} />}
        <SettlementRow label={POS_TEXT.rounding} value={`${totals.roundOff > 0 ? "+" : totals.roundOff < 0 ? "−" : ""}${formatRupees(Math.abs(totals.roundOff))}`} />
      </div>

      <NetPayableCard payablePaise={totals.payable} />

      <PaymentMethodPicker value={payment.type} onChange={(type) => onPaymentChange({ ...payment, type })} />
      <TenderFields payment={payment} payablePaise={totals.payable} onChange={onPaymentChange} />

      <button
        type="button"
        onClick={onSave}
        disabled={empty || busy || !!problem}
        className="flex items-center justify-center gap-2 rounded-lg bg-success px-4 py-3 text-sm font-bold text-white shadow-card hover:brightness-110 disabled:opacity-50"
      >
        <Printer aria-hidden className="size-4" />
        {saving ? POS_TEXT.saving : POS_TEXT.save}
      </button>
      {!empty && problem && <p role="alert" className="-mt-1.5 text-2xs text-destructive">{problem}</p>}

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={onHold} disabled={empty || busy} className="flex items-center justify-center gap-1 rounded-lg bg-muted px-2 py-2 text-2xs font-semibold text-foreground hover:bg-border disabled:opacity-50">
          <PauseCircle aria-hidden className="size-3.5" />
          {POS_TEXT.hold}
        </button>
        <button type="button" onClick={onVoid} disabled={empty || busy} className="flex items-center justify-center gap-1 rounded-lg bg-danger-soft px-2 py-2 text-2xs font-semibold text-danger-strong hover:brightness-95 disabled:opacity-50">
          <Ban aria-hidden className="size-3.5" />
          {POS_TEXT.void}
        </button>
      </div>
    </Panel>
  );
}

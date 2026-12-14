"use client";

import { CircleCheck } from "lucide-react";
import { formatRupees, PURCHASE_TEXT, toPaise } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { PosPanelTitle } from "@/features/pos/components/posPanelTitle";
import { SettlementRow } from "@/features/pos/components/settlementRow";
import type { PurchaseSettlement } from "@/services/purchaseService";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { useSupplierPanel } from "../hooks/useSupplierPanel";
import { formatSlabRates } from "../lib/formatSlabRates";
import { NetInvoicedCard } from "./netInvoicedCard";
import { PaymentTermsPicker } from "./paymentTermsPicker";

type PurchaseSettlementPanelProps = {
  preview: PurchaseSettlement | undefined;
  /** The figures are the browser estimate, not the backend preview yet. */
  estimated: boolean;
  calculating: boolean;
  problem: string | null;
  posting: boolean;
  canPost: boolean;
  onPost: () => void;
};

/** Settlement & Terms: subtotal (browser estimate until the backend preview arrives), discount, input GST, rounding and net payable; payment terms and Post (F10). */
export function PurchaseSettlementPanel({ preview, estimated, calculating, problem, posting, canPost, onPost }: PurchaseSettlementPanelProps) {
  const { bill } = usePurchaseBill();
  const supplier = useSupplierPanel().data;
  const empty = bill.lines.length === 0;
  const slabs = preview?.summary.tax_slabs;
  const rounding = toPaise(preview?.round_off);
  const status = empty ? PURCHASE_TEXT.awaitingItems : !bill.supplierId ? PURCHASE_TEXT.needsSupplier : calculating ? PURCHASE_TEXT.calculating : estimated ? PURCHASE_TEXT.estimated : preview ? PURCHASE_TEXT.ready : PURCHASE_TEXT.awaitingItems;
  const amount = (value: string | undefined) => formatRupees(toPaise(value));

  return (
    <Panel className="flex flex-col gap-3 p-3">
      <PosPanelTitle
        title={PURCHASE_TEXT.settlement}
        aside={<span className="rounded bg-secondary px-1.5 py-0.5 text-3xs font-medium text-muted-foreground">{status}</span>}
      />
      <div className="flex flex-col gap-1.5 border-t border-border pt-2.5">
        <SettlementRow label={PURCHASE_TEXT.subtotal} value={amount(preview?.taxable_amount)} valueClassName="text-foreground" />
        <SettlementRow label={PURCHASE_TEXT.tradeDiscount} value={amount(preview?.summary.total_discount)} valueClassName="text-foreground" />
        {preview?.is_inter_state ? (
          <SettlementRow label={`${PURCHASE_TEXT.inputIgst} ${formatSlabRates(slabs, false)}`} value={amount(preview.igst_amount)} valueClassName="text-foreground" />
        ) : (
          <>
            <SettlementRow label={`${PURCHASE_TEXT.inputCgst} ${formatSlabRates(slabs, true)}`} value={amount(preview?.cgst_amount)} valueClassName="text-foreground" />
            <SettlementRow label={`${PURCHASE_TEXT.inputSgst} ${formatSlabRates(slabs, true)}`} value={amount(preview?.sgst_amount)} valueClassName="text-foreground" />
          </>
        )}
        {toPaise(preview?.cess_amount) > 0 && <SettlementRow label={PURCHASE_TEXT.cess} value={amount(preview?.cess_amount)} valueClassName="text-foreground" />}
        <SettlementRow label={PURCHASE_TEXT.rounding} value={`${rounding > 0 ? "+" : rounding < 0 ? "−" : ""}${formatRupees(Math.abs(rounding))}`} valueClassName="text-foreground" />
      </div>

      <NetInvoicedCard netPaise={toPaise(preview?.net_amount)} items={bill.lines.length} />
      <PaymentTermsPicker creditDays={supplier?.payment_terms.credit_days} disabled={empty} />

      {problem && !empty && <p className="text-3xs text-caution">{problem}</p>}
      <button
        type="button"
        onClick={onPost}
        disabled={!canPost}
        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-3 text-xs font-semibold text-white hover:bg-primary-strong disabled:bg-secondary disabled:text-muted-foreground"
      >
        <CircleCheck aria-hidden className="size-4" />
        {posting ? PURCHASE_TEXT.posting : PURCHASE_TEXT.post}
      </button>
    </Panel>
  );
}

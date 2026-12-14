"use client";

import { useEffect, useState } from "react";
import { POS_TEXT, type PosShortcutAction } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Skeleton } from "@/components/layout/skeleton";
import { focusById } from "@/lib/utils/focusById";
import { toApiError } from "@/services/toApiError";
import type { BillPrint } from "@/services/salesService";
import { useBillTotals } from "../hooks/useBillTotals";
import { useHoldBill } from "../hooks/useHoldBill";
import { usePosBill } from "../hooks/usePosBill";
import { usePosAutoSetup } from "../hooks/usePosAutoSetup";
import { usePosShortcuts } from "../hooks/usePosShortcuts";
import { useRecallBill } from "../hooks/useRecallBill";
import { useSaveBill } from "../hooks/useSaveBill";
import type { BillPayment } from "../lib/billPayment";
import { focusFastPick } from "../lib/focusFastPick";
import { getPaymentProblem } from "../lib/getPaymentProblem";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import { CartPanel } from "./cartPanel";
import { CustomerPanel } from "./customerPanel";
import { FastPickPanel } from "./fastPickPanel";
import { PosReceipt } from "./posReceipt";
import { PosSessionBar } from "./posSessionBar";
import { PosShortcutBar } from "./posShortcutBar";
import { ScanSearchPanel } from "./scanSearchPanel";
import { SettlementPanel } from "./settlementPanel";

const NEW_PAYMENT: BillPayment = { type: "cash", tenderedPaise: 0, reference: "" };

/**
 * Sales Invoice (POS): customer, scan/search, cart, Fast Pick and settlement, with F-key shortcuts.
 * A new business gets its counter and shift automatically (usePosAutoSetup).
 */
export function PosScreen() {
  const setup = usePosAutoSetup();
  const { bill, dispatch } = usePosBill();
  const { totals } = useBillTotals();
  const save = useSaveBill();
  const hold = useHoldBill();
  const recall = useRecallBill();
  const [payment, setPayment] = useState<BillPayment>(NEW_PAYMENT);
  const [receipt, setReceipt] = useState<BillPrint | null>(null);
  const [manualRow, setManualRow] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const busy = save.isPending || hold.isPending || recall.isPending;
  const problem = getPaymentProblem(payment, totals.payable, bill.customer);
  const canSave = bill.lines.length > 0 && !busy && !problem;
  const error = save.error ?? hold.error ?? recall.error;

  // Print once the receipt for a newly saved bill is on the page.
  useEffect(() => {
    if (receipt) window.print();
  }, [receipt]);

  const onSave = () => {
    if (!canSave) return;
    save.mutate(payment, {
      onSuccess: ({ print }) => {
        setPayment(NEW_PAYMENT);
        setReceipt(print);
        focusById(POS_ELEMENT_IDS.scan);
      },
    });
  };
  const onHold = () => bill.lines.length > 0 && !busy && hold.mutate();
  const onVoid = () => bill.lines.length > 0 && window.confirm(POS_TEXT.confirmVoid) && dispatch({ type: "clear" });
  const onManualRow = () => {
    setManualRow(true);
    focusById(POS_ELEMENT_IDS.manualRow);
  };

  const handlers: Record<PosShortcutAction, () => void> = {
    help: () => setHelpOpen((open) => !open),
    scan: () => focusById(POS_ELEMENT_IDS.scan),
    customer: () => focusById(POS_ELEMENT_IDS.customerSearch),
    qty: () => bill.lines.length && focusById(`${POS_ELEMENT_IDS.qtyPrefix}${bill.lines[bill.lines.length - 1].key}`),
    hold: onHold,
    discount: () => focusById(POS_ELEMENT_IDS.billDiscount),
    tender: () => focusById(POS_ELEMENT_IDS.tender),
    save: onSave,
    manualRow: onManualRow,
    search: () => focusById(POS_ELEMENT_IDS.search),
    fastPick: focusFastPick,
    void: onVoid,
  };
  usePosShortcuts(handlers);

  if (setup.error) return <Panel className="p-5 text-sm text-destructive">{toApiError(setup.error).message}</Panel>;
  if (setup.noLocation) return <Panel className="p-5 text-sm text-muted-foreground">{POS_TEXT.noLocation}</Panel>;
  if (!setup.ready) return <Skeleton className="h-40 rounded-xl" />;

  return (
    <>
      <PosSessionBar />
      <PosShortcutBar onAction={(action) => handlers[action]()} helpOpen={helpOpen} />

      <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          <CustomerPanel />
          <ScanSearchPanel actionError={error ? toApiError(error).message : null} saved={save.data?.saved ?? null} />
          <SettlementPanel
            payment={payment}
            onPaymentChange={setPayment}
            onSave={onSave}
            onHold={onHold}
            onVoid={onVoid}
            saving={save.isPending}
            busy={busy}
            problem={problem}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <CartPanel
            onHold={onHold}
            onRecall={(ref) => recall.mutate(ref)}
            onClear={onVoid}
            busy={busy}
            manualRow={manualRow}
            onManualRow={(open) => (open ? onManualRow() : setManualRow(false))}
            onScan={handlers.scan}
            onFastPick={focusFastPick}
          />
          <FastPickPanel />
        </div>
      </div>

      {receipt && <PosReceipt print={receipt} />}
    </>
  );
}

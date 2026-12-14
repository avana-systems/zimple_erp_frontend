"use client";

import { PauseCircle, ShoppingCart, Trash2 } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { useBillTotals } from "../hooks/useBillTotals";
import { usePosBill } from "../hooks/usePosBill";
import { CartEmptyState } from "./cartEmptyState";
import { CartHintBar } from "./cartHintBar";
import { CartRow } from "./cartRow";
import { HeldBillsMenu } from "./heldBillsMenu";
import { ManualEntryRow } from "./manualEntryRow";
import { PosKbd } from "./posKbd";
import { PosPanelTitle } from "./posPanelTitle";
import { TaxSlabStrip } from "./taxSlabStrip";

/** Text alignment per column of POS_TEXT.columns: amounts right, GST centred. */
const COLUMN_ALIGN = ["", "", "", "", "", "", "text-right", "text-right", "text-center", "text-right", "text-right"];

type CartPanelProps = {
  onHold: () => void;
  onRecall: (ref: string) => void;
  onClear: () => void;
  busy: boolean;
  manualRow: boolean;
  onManualRow: (open: boolean) => void;
  onScan: () => void;
  onFastPick: () => void;
};

/** The cart: line items with quantity controls, hold / recall / clear, keyboard hints and the GST slab strip. */
export function CartPanel({ onHold, onRecall, onClear, busy, manualRow, onManualRow, onScan, onFastPick }: CartPanelProps) {
  const { bill, dispatch } = usePosBill();
  const { lines, units } = useBillTotals();
  const empty = bill.lines.length === 0;
  const columns = POS_TEXT.columns.length + 1;

  return (
    <Panel className="flex min-h-[420px] flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3">
        <PosPanelTitle
          icon={<ShoppingCart className="size-4" />}
          title={POS_TEXT.activeCart}
          aside={<span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-3xs font-bold text-primary-strong">{POS_TEXT.lineItems(bill.lines.length, units)}</span>}
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={onHold} disabled={empty || busy} className="flex items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-3xs font-semibold text-foreground hover:bg-secondary disabled:opacity-50">
            <PauseCircle aria-hidden className="size-3" />
            {POS_TEXT.holdBill}
            <PosKbd>F6</PosKbd>
          </button>
          <HeldBillsMenu onRecall={onRecall} disabled={busy} />
          <button type="button" onClick={onClear} disabled={empty || busy} className="flex items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-3xs font-semibold text-destructive hover:bg-danger-soft disabled:opacity-50">
            <Trash2 aria-hidden className="size-3" />
            {POS_TEXT.clearCart}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full min-w-[940px] text-left">
          <thead className="bg-secondary">
            <tr>
              {POS_TEXT.columns.map((column, i) => (
                <th key={column} scope="col" className={`px-2 py-2 text-3xs font-semibold text-muted-foreground uppercase ${COLUMN_ALIGN[i]}`}>
                  {column}
                </th>
              ))}
              <th scope="col">
                <span className="sr-only">{POS_TEXT.removeLine}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lines.map(({ line, tax }, index) => (
              <CartRow
                key={line.key}
                index={index}
                line={line}
                tax={tax}
                onQty={(qty) => dispatch({ type: "setQty", key: line.key, qty })}
                onRemove={() => dispatch({ type: "remove", key: line.key })}
              />
            ))}
            {manualRow && <ManualEntryRow index={lines.length} columns={columns} onClose={() => onManualRow(false)} />}
          </tbody>
        </table>
        {empty && !manualRow && <CartEmptyState onScan={onScan} onManualRow={() => onManualRow(true)} onFastPick={onFastPick} />}
      </div>

      <CartHintBar units={units} />
      <TaxSlabStrip />
    </Panel>
  );
}

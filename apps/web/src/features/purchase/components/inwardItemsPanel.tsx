"use client";

import { CirclePlus, PauseCircle, Trash2 } from "lucide-react";
import { PURCHASE_TEXT, toPaise } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { PosKbd } from "@/features/pos/components/posKbd";
import { PosPanelTitle } from "@/features/pos/components/posPanelTitle";
import { formatQty } from "@/features/pos/lib/formatQty";
import type { PurchaseSettlement } from "@/services/purchaseService";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { estimateLineTotal } from "../lib/estimateLineTotal";
import { sumLineQty } from "../lib/sumLineQty";
import { ImportMenu } from "./importMenu";
import { InwardEmptyState } from "./inwardEmptyState";
import { InwardHintBar } from "./inwardHintBar";
import { InwardRow } from "./inwardRow";
import { PurchaseHeldMenu } from "./purchaseHeldMenu";
import { PurchaseManualRow } from "./purchaseManualRow";
import { ToolbarButton } from "./toolbarButton";

/** Text alignment per column of PURCHASE_TEXT.columns: amounts right, GST centred. */
const COLUMN_ALIGN = ["", "", "", "", "", "text-right", "text-right", "text-right", "text-right", "text-center", "text-right"];

type InwardItemsPanelProps = {
  preview: PurchaseSettlement | undefined;
  busy: boolean;
  manualRow: boolean;
  onManualRow: (open: boolean) => void;
  importOpen: boolean;
  onImportOpen: (open: boolean) => void;
  onImport: (source: { kind: "challan" | "order"; id: string }) => void;
  onHold: () => void;
  onRecall: (ref: string) => void;
  onClear: () => void;
  onScan: () => void;
};

/** Active Inward Items: toolbar (add line, import, hold, recall, clear), the editable grid and keyboard hints. */
export function InwardItemsPanel(props: InwardItemsPanelProps) {
  const { preview, busy, manualRow, onManualRow, importOpen, onImportOpen, onImport, onHold, onRecall, onClear, onScan } = props;
  const { bill, dispatch } = usePurchaseBill();
  const empty = bill.lines.length === 0;
  const billed = sumLineQty(bill.lines, "item_child_qty");
  const free = sumLineQty(bill.lines, "item_child_free_qty");
  const columns = PURCHASE_TEXT.columns.length + 1;

  return (
    <Panel className="flex flex-col overflow-hidden">
      <div className="flex flex-col gap-2.5 p-3">
        <div className="flex flex-wrap items-center gap-3">
          <PosPanelTitle
            title={PURCHASE_TEXT.activeItems}
            aside={<span className="rounded-full bg-muted px-2 py-0.5 text-3xs font-bold text-primary-strong">{PURCHASE_TEXT.lineItems(bill.lines.length, formatQty(billed + free))}</span>}
          />
          <span className="text-2xs text-muted-foreground">
            {PURCHASE_TEXT.linkage}: <span className="text-foreground">{bill.link ? `${bill.link.kind === "challan" ? PURCHASE_TEXT.grn : PURCHASE_TEXT.po} ${bill.link.number}` : PURCHASE_TEXT.noneLinked}</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => onManualRow(true)} className="flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong">
            <CirclePlus aria-hidden className="size-3.5" />+ {PURCHASE_TEXT.addLineItem}
            <PosKbd className="bg-white/20 text-white">Ins</PosKbd>
          </button>
          <ImportMenu open={importOpen} onOpenChange={onImportOpen} onImport={onImport} disabled={busy} />
          <ToolbarButton onClick={onHold} disabled={empty || busy}>
            <PauseCircle aria-hidden className="size-3.5" />
            {PURCHASE_TEXT.holdBill}
          </ToolbarButton>
          <PurchaseHeldMenu onRecall={onRecall} disabled={busy} />
          <ToolbarButton onClick={onClear} disabled={empty || busy} className="text-muted-foreground">
            <Trash2 aria-hidden className="size-3.5" />
            {PURCHASE_TEXT.clearTable}
          </ToolbarButton>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left">
          <thead className="bg-secondary">
            <tr>
              {PURCHASE_TEXT.columns.map((column, i) => (
                <th key={column} scope="col" className={`px-1.5 py-2.5 text-3xs font-semibold text-muted-foreground uppercase ${COLUMN_ALIGN[i]}`}>
                  {column}
                </th>
              ))}
              <th scope="col">
                <span className="sr-only">{PURCHASE_TEXT.removeLine}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {bill.lines.map((line, index) => (
              <InwardRow
                key={line.key}
                index={index}
                line={line}
                totalPaise={preview ? toPaise(preview.lines[index]?.line_total) : estimateLineTotal(line)}
                onChange={(field, value) => dispatch({ type: "updateLine", key: line.key, field, value })}
                onRemove={() => dispatch({ type: "removeLine", key: line.key })}
              />
            ))}
            {manualRow && <PurchaseManualRow index={bill.lines.length} columns={columns} onClose={() => onManualRow(false)} />}
          </tbody>
        </table>
        {empty && !manualRow && <InwardEmptyState onScan={onScan} onManualRow={() => onManualRow(true)} onImport={() => onImportOpen(true)} />}
      </div>

      <InwardHintBar freeQty={free} billedQty={billed} />
    </Panel>
  );
}

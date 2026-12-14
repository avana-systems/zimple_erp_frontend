"use client";

import { FileInput } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { useImportSources } from "../hooks/useImportSources";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { ToolbarButton } from "./toolbarButton";

type ImportMenuProps = { open: boolean; onOpenChange: (open: boolean) => void; onImport: (source: { kind: "challan" | "order"; id: string }) => void; disabled?: boolean };

/** "Import PO / GRN": the supplier's unbilled GRNs and open POs; picking one fills the grid. */
export function ImportMenu({ open, onOpenChange, onImport, disabled }: ImportMenuProps) {
  const supplierId = usePurchaseBill().bill.supplierId;
  const sources = useImportSources(open);
  const challans = sources.data?.challans ?? [];
  const orders = sources.data?.orders ?? [];

  const pick = (source: { kind: "challan" | "order"; id: string }) => {
    onOpenChange(false);
    onImport(source);
  };

  return (
    <div className="relative">
      <ToolbarButton aria-expanded={open} disabled={disabled} onClick={() => onOpenChange(!open)}>
        <FileInput aria-hidden className="size-3.5" />
        {PURCHASE_TEXT.importPoGrn}
      </ToolbarButton>
      {open && (
        <ul className="absolute left-0 z-20 mt-1 w-72 rounded-lg border border-border bg-white py-1 shadow-lg">
          {!supplierId && <li className="px-3 py-2 text-2xs text-muted-foreground">{PURCHASE_TEXT.importNeedsSupplier}</li>}
          {supplierId && sources.isFetching && <li className="px-3 py-2 text-2xs text-muted-foreground">{PURCHASE_TEXT.searching}</li>}
          {supplierId && sources.isSuccess && challans.length + orders.length === 0 && (
            <li className="px-3 py-2 text-2xs text-muted-foreground">{PURCHASE_TEXT.noImportSources}</li>
          )}
          {challans.map((c) => (
            <li key={c.purchase_challan_register_id}>
              <button type="button" onClick={() => pick({ kind: "challan", id: c.purchase_challan_register_id })} className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary">
                <span className="text-xs font-semibold text-foreground">
                  {PURCHASE_TEXT.grn} {c.purchase_challan_no ?? ""} · {c.purchase_challan_date}
                </span>
                <span className="text-3xs text-muted-foreground">{PURCHASE_TEXT.importSummary(c.line_count, formatAmount(c.net_amount))}</span>
              </button>
            </li>
          ))}
          {orders.map((o) => (
            <li key={o.purchase_order_register_id}>
              <button type="button" onClick={() => pick({ kind: "order", id: o.purchase_order_register_id })} className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary">
                <span className="text-xs font-semibold text-foreground">
                  {PURCHASE_TEXT.po} {o.purchase_order_no ?? ""} · {o.purchase_order_date}
                </span>
                <span className="text-3xs text-muted-foreground">{PURCHASE_TEXT.pendingQty(o.pending_qty)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

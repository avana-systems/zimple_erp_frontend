"use client";

import { Hourglass, Truck, TriangleAlert } from "lucide-react";
import { DASHBOARD_EXPIRY_URGENT_DAYS, DASHBOARD_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";
import { useExpiringBatches } from "../hooks/useExpiringBatches";
import { formatAmount } from "../lib/formatAmount";
import { formatQty } from "../lib/formatQty";
import { toPanelMessage } from "../lib/toPanelMessage";
import { PanelHeader } from "./panelHeader";
import { PanelMessage } from "./panelMessage";

/** In-stock batches expiring in 30–60 days, from GET /dashboard/expiring-batches, with a clearance action for each. */
export function ExpiringBatches() {
  const query = useExpiringBatches();
  const batches = query.data?.batches ?? [];

  return (
    <Panel className="pb-3">
      <PanelHeader
        icon={<Hourglass aria-hidden className="size-5 text-caution" />}
        title="Expiring Batches (30–60d)"
        subtitle="Fast-track clearance & liquidation"
        titleClassName="text-base"
        actions={query.data && <span className="text-2xs font-bold text-destructive">{DASHBOARD_TEXT.atRisk(formatAmount(query.data.at_risk_mrp))}</span>}
      />
      {batches.length === 0 ? (
        <PanelMessage>{toPanelMessage(query, DASHBOARD_TEXT.noExpiring)}</PanelMessage>
      ) : (
        <ul className="flex flex-col gap-2.5 px-3">
          {batches.map((batch) => {
            const urgent = batch.days_left <= DASHBOARD_EXPIRY_URGENT_DAYS;
            return (
              <li key={batch.item_child_barcode_id} className="flex flex-col gap-1.5 rounded-lg bg-secondary p-2.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-body-sm font-semibold text-foreground">{batch.item_name}</p>
                  <Pill tone={urgent ? "danger" : "caution"}>{DASHBOARD_TEXT.expiresIn(batch.days_left)}</Pill>
                </div>
                <div className="grid grid-cols-3 text-2xs text-muted-foreground">
                  <span>
                    Batch: <strong className="font-bold text-foreground">{batch.batch_no ?? batch.item_child_barcode}</strong>
                  </span>
                  <span>
                    MRP: <strong className="font-bold text-foreground">{formatAmount(batch.item_mrp)}</strong>
                  </span>
                  <span className="text-right">
                    Stock: <strong className={urgent ? "font-bold text-destructive" : "font-bold text-foreground"}>{formatQty(batch.item_qty, batch.item_unit_name)}</strong>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-2xs font-semibold">
                  <span className={batch.supplier_return_possible ? "flex items-center gap-1 text-success" : "flex items-center gap-1 text-caution"}>
                    {batch.supplier_return_possible ? <Truck aria-hidden className="size-3" /> : <TriangleAlert aria-hidden className="size-3" />}
                    {batch.supplier_return_possible ? DASHBOARD_TEXT.supplierReturn : DASHBOARD_TEXT.noSupplierReturn}
                  </span>
                  <a href="#" className="text-primary hover:underline">
                    {batch.supplier_return_possible ? DASHBOARD_TEXT.initiateRtv : DASHBOARD_TEXT.pushB2b}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

"use client";

import { Archive, ShoppingCart } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";
import { useStockAlerts } from "../hooks/useStockAlerts";
import { formatQty } from "../lib/formatQty";
import { toPanelMessage } from "../lib/toPanelMessage";
import { PanelHeader } from "./panelHeader";
import { PanelMessage } from "./panelMessage";

/** Items below their minimum stock, from GET /dashboard/stock-alerts, each with a Reorder PO button. */
export function StockWarnings() {
  const query = useStockAlerts();
  const items = query.data?.items ?? [];

  return (
    <Panel className="pb-3">
      <PanelHeader
        icon={<Archive aria-hidden className="size-5 text-destructive" />}
        title="Stock Buffer Warnings"
        subtitle="Items breaching Safety Thresholds"
        titleClassName="text-base"
        actions={query.data && <Pill tone={query.data.total ? "danger" : "soft"}>{DASHBOARD_TEXT.skus(query.data.total)}</Pill>}
      />
      {items.length === 0 ? (
        <PanelMessage>{toPanelMessage(query, DASHBOARD_TEXT.noStockAlerts)}</PanelMessage>
      ) : (
        <ul className="flex flex-col gap-3 px-3">
          {items.map((item) => {
            const critical = item.severity === "critical";
            return (
              <li key={`${item.item_master_id}-${item.location_name}`} className="flex flex-col gap-2.5 rounded-lg bg-secondary p-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-heading text-heading-sm font-semibold text-foreground">{item.item_name}</p>
                    <p className="text-2xs text-muted-foreground">{[item.sku && `SKU: ${item.sku}`, item.hsn && `HSN: ${item.hsn}`].filter(Boolean).join(" • ")}</p>
                  </div>
                  <Pill tone={critical ? "danger" : "caution"}>{critical ? DASHBOARD_TEXT.critical : DASHBOARD_TEXT.warning}</Pill>
                </div>
                <dl className="grid grid-cols-3 rounded-md bg-white py-2 text-center">
                  {[
                    [DASHBOARD_TEXT.onHand, formatQty(item.on_hand, item.unit), critical ? "text-destructive" : "text-caution"],
                    [DASHBOARD_TEXT.minBuffer, formatQty(item.min_qty, item.unit), "text-foreground"],
                    [DASHBOARD_TEXT.leadTime, item.lead_time_days === null ? DASHBOARD_TEXT.notAvailable : DASHBOARD_TEXT.days(item.lead_time_days), "text-foreground"],
                  ].map(([label, value, tone]) => (
                    <div key={label}>
                      <dt className="text-[10px] leading-4 tracking-[0.3px] text-muted-foreground uppercase">{label}</dt>
                      <dd className={cn("text-body-sm font-semibold", tone)}>{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-2xs font-semibold text-muted-foreground">{DASHBOARD_TEXT.supplier(item.supplier_name)}</p>
                  <button type="button" className="flex items-center gap-1 rounded bg-primary px-2.5 py-1 text-2xs font-semibold text-white hover:bg-primary-strong">
                    <ShoppingCart aria-hidden className="size-3" />
                    {DASHBOARD_TEXT.reorderPo}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

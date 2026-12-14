"use client";

import { TriangleAlert } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { formatAmount } from "../lib/formatAmount";

/** Orange-flagged ITC mismatch notice with a resolve button and GSTR-3B status. Hidden when nothing is at risk. */
export function ItcAlert() {
  const overview = useDashboardOverview().data;
  const itc = overview?.alerts.itc_reconciliation;
  if (!itc || Number(itc.tax_at_risk) <= 0) return null;

  return (
    <Panel className="flex flex-wrap items-center justify-between gap-3 px-3 py-2">
      <div role="alert" className="flex items-center gap-3">
        <span className="flex h-7 w-6 shrink-0 items-center justify-center rounded-lg bg-caution-soft">
          <TriangleAlert aria-hidden className="size-4 text-caution" />
        </span>
        <div>
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-heading text-heading-sm font-semibold text-foreground">{DASHBOARD_TEXT.itcTitle}</span>
            <span className="text-[13px] leading-[18px] text-muted-foreground">{DASHBOARD_TEXT.itcMessage}</span>
            <span className="text-base leading-6 font-semibold text-destructive">{formatAmount(itc.tax_at_risk)}</span>
          </p>
          <p className="text-xs leading-4 text-muted-foreground">
            {DASHBOARD_TEXT.itcDetail(itc.bills, itc.suppliers.map((s) => s.supplier_name))}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="w-[130px] rounded bg-muted px-4 py-1 text-label font-semibold text-primary-strong hover:bg-border">
          {DASHBOARD_TEXT.itcAction}
        </button>
        <span className="w-[136px] rounded bg-secondary px-2 py-1 text-[11px] leading-[16.5px] text-muted-foreground">
          {DASHBOARD_TEXT.gstr3b} <strong className="font-bold text-caution">{DASHBOARD_TEXT.gstrNeedsGsp}</strong>
        </span>
      </div>
    </Panel>
  );
}

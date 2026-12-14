"use client";

import { BadgeCheck, Download, FileSpreadsheet, Zap } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import { Panel } from "@/components/layout/panel";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { formatMonthTag } from "../lib/formatMonthTag";
import { formatSyncTime } from "../lib/formatSyncTime";
import { LocationFilter } from "./locationFilter";
import { PeriodFilter } from "./periodFilter";

/** Branch and period filters, live sync status, and compliance/quick-action buttons. */
export function OperationsBar() {
  const overview = useDashboardOverview().data;
  const syncedAt = overview?.compliance.gsp.last_synced_at ?? null;

  return (
    <Panel className="flex flex-wrap items-start justify-between gap-4 p-3">
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap gap-6">
          <LocationFilter />
          <PeriodFilter />
        </div>
        <span className={cn("flex items-center gap-2 rounded-lg px-3 py-1.5", syncedAt ? "bg-mint/40" : "bg-caution-soft")}>
          <span aria-hidden className={cn("size-2 rounded-full", syncedAt ? "bg-success" : "bg-caution")} />
          <span className={cn("text-xs leading-4 font-semibold", syncedAt ? "text-mint-foreground" : "text-caution")}>
            {syncedAt ? DASHBOARD_TEXT.gspSynced : DASHBOARD_TEXT.gspNotConnected}
          </span>
          {syncedAt && <span className="text-label font-semibold text-success-strong">{formatSyncTime(syncedAt)}</span>}
        </span>
      </div>

      <div className="flex flex-col items-start gap-2.5">
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs leading-4 font-semibold text-success">
            <BadgeCheck aria-hidden className="size-3.5" />
            {overview ? DASHBOARD_TEXT.ewayCompliance(overview.compliance.eway.compliance_pct) : DASHBOARD_TEXT.loading}
          </span>
          <span className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-xs leading-4 font-medium text-foreground">
            <FileSpreadsheet aria-hidden className="size-3.5" />
            {DASHBOARD_TEXT.gstr1}
            {overview && <span className="rounded bg-primary-strong px-1.5 text-[10px] leading-4 font-bold text-white">{formatMonthTag(overview.as_of)}</span>}
          </span>
          <button type="button" className="flex items-center gap-1.5 rounded-lg bg-surface-soft px-3 py-1.5 text-xs leading-4 font-medium text-foreground hover:bg-muted">
            <Download aria-hidden className="size-3" />
            Export MIS
          </button>
        </div>
        <button type="button" className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-xs leading-4 font-medium text-white shadow-card hover:bg-primary-strong">
          <Zap aria-hidden className="size-3.5" />
          Fast Action Hub
        </button>
      </div>
    </Panel>
  );
}

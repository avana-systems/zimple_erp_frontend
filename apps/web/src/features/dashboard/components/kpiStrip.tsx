"use client";

import { Landmark, MessageSquareText } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { formatAmount } from "../lib/formatAmount";
import { formatAmountShort } from "../lib/formatAmountShort";
import { formatWeekday } from "../lib/formatWeekday";
import { toTenderRows } from "../lib/toTenderRows";
import { KpiActionButton } from "./kpiActionButton";
import { KpiCard } from "./kpiCard";
import { KpiRow } from "./kpiRow";

const LOADING = DASHBOARD_TEXT.loading;

/** The five finance and operations KPI cards, from GET /dashboard/overview. */
export function KpiStrip() {
  const overview = useDashboardOverview().data;
  if (!overview) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {[DASHBOARD_TEXT.salesTitle, DASHBOARD_TEXT.purchasesTitle, DASHBOARD_TEXT.marginTitle, DASHBOARD_TEXT.debtorsTitle, DASHBOARD_TEXT.creditorsTitle].map((title) => (
          <KpiCard key={title} title={title} value={DASHBOARD_TEXT.notAvailable} caption={LOADING}>
            <KpiRow row={{ label: LOADING, value: "" }} />
          </KpiCard>
        ))}
      </div>
    );
  }

  const { sales, purchases, margin, debtors, creditors, tax, as_of } = overview;
  const change = sales.change_pct === null ? null : Number(sales.change_pct);
  const marginPct = margin.margin_pct === null ? 0 : Math.min(100, Math.max(0, Number(margin.margin_pct)));
  const tenders = toTenderRows(sales.tenders);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <KpiCard
        title={DASHBOARD_TEXT.salesTitle}
        badge={change === null ? { text: DASHBOARD_TEXT.salesNoChange, tone: "soft" } : { text: `${Math.abs(change).toFixed(1)}%`, tone: change >= 0 ? "mint" : "danger", trend: change >= 0 }}
        value={formatAmount(sales.net_today)}
        caption={DASHBOARD_TEXT.salesCaption(formatAmount(sales.net_same_day_last_week), formatWeekday(as_of))}
      >
        {tenders.length ? tenders.map((row) => <KpiRow key={row.label} row={row} />) : <KpiRow row={{ label: DASHBOARD_TEXT.noTenders, value: "" }} />}
        <div className="pt-1">
          <KpiRow row={{ label: DASHBOARD_TEXT.salesTax, value: formatAmount(tax.today.output_tax), tone: "indigo" }} small />
        </div>
      </KpiCard>

      <KpiCard
        title={DASHBOARD_TEXT.purchasesTitle}
        badge={{ text: DASHBOARD_TEXT.consignments(purchases.consignments_today), tone: "indigo" }}
        value={formatAmount(purchases.amount_today)}
        caption={DASHBOARD_TEXT.purchasesCaption(formatAmountShort(purchases.amount_mtd))}
      >
        <KpiRow row={{ label: DASHBOARD_TEXT.pendingGrnQa, value: DASHBOARD_TEXT.batches(purchases.quarantine.batches), badge: "caution" }} />
        <KpiRow row={{ label: DASHBOARD_TEXT.grnsToday, value: String(purchases.grns_today) }} />
        <KpiRow row={{ label: DASHBOARD_TEXT.purchaseReturns, value: formatAmount(purchases.returns_today), tone: "danger" }} />
        <div className="mt-1 border-t border-border pt-2">
          <KpiRow row={{ label: DASHBOARD_TEXT.itcAvailable, value: formatAmount(tax.itc_mtd.available), tone: "success" }} small />
        </div>
      </KpiCard>

      <KpiCard
        title={DASHBOARD_TEXT.marginTitle}
        badge={{ text: DASHBOARD_TEXT.marginBadge, tone: "mint" }}
        value={formatAmount(margin.gross_margin_mtd)}
        valueClassName="text-success"
        caption={DASHBOARD_TEXT.marginCaption(margin.margin_pct)}
      >
        <div className="h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={marginPct} aria-valuemin={0} aria-valuemax={100} aria-label="Realized margin">
          <div className="h-full rounded-full bg-success" style={{ width: `${marginPct}%` }} />
        </div>
        <div className="flex flex-col gap-1 pt-1">
          {margin.by_category.length ? (
            margin.by_category.slice(0, 3).map((c) => (
              <KpiRow key={c.item_category_id ?? c.item_category_name} row={{ label: `${c.item_category_name}:`, value: c.margin_pct === null ? DASHBOARD_TEXT.notAvailable : `${c.margin_pct}%` }} small />
            ))
          ) : (
            <KpiRow row={{ label: DASHBOARD_TEXT.noCategories, value: "" }} small />
          )}
        </div>
      </KpiCard>

      <KpiCard
        title={DASHBOARD_TEXT.debtorsTitle}
        badge={{ text: DASHBOARD_TEXT.over30(formatAmountShort(debtors.over_30_days)), tone: Number(debtors.over_30_days) > 0 ? "danger" : "soft" }}
        value={formatAmount(debtors.total)}
        caption={DASHBOARD_TEXT.debtorsCaption(debtors.parties)}
      >
        <KpiRow row={{ label: DASHBOARD_TEXT.due0to15, value: formatAmountShort(debtors.ageing.d0_15) }} />
        <KpiRow row={{ label: DASHBOARD_TEXT.due16to30, value: formatAmountShort(debtors.ageing.d16_30), tone: "caution" }} />
        <KpiActionButton icon={<MessageSquareText aria-hidden className="size-3" />} className="bg-mint/50 text-mint-foreground hover:bg-mint">
          {DASHBOARD_TEXT.debtorsAction}
        </KpiActionButton>
      </KpiCard>

      <KpiCard
        title={DASHBOARD_TEXT.creditorsTitle}
        badge={{ text: DASHBOARD_TEXT.suppliers(creditors.suppliers), tone: "soft" }}
        value={formatAmount(creditors.total)}
        caption={DASHBOARD_TEXT.creditorsCaption(formatAmount(creditors.due_this_week))}
        captionClassName="text-destructive"
      >
        <KpiRow row={{ label: DASHBOARD_TEXT.itcHold, value: formatAmount(tax.itc_mtd.on_hold), tone: "danger" }} />
        <KpiRow row={{ label: DASHBOARD_TEXT.overdue, value: formatAmount(creditors.overdue) }} />
        <KpiActionButton icon={<Landmark aria-hidden className="size-3" />} className="mt-1 bg-muted text-primary-strong hover:bg-border">
          {DASHBOARD_TEXT.creditorsAction}
        </KpiActionButton>
      </KpiCard>
    </div>
  );
}

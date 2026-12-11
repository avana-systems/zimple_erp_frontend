import { Landmark, MessageSquareText } from "lucide-react";
import { KPIS } from "../data/dashboardMock";
import { KpiActionButton } from "./kpiActionButton";
import { KpiCard } from "./kpiCard";
import { KpiRow } from "./kpiRow";

/** The five finance and operations KPI cards. */
export function KpiStrip() {
  const { sales, purchases, margin, debtors, creditors } = KPIS;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <KpiCard {...sales}>
        {sales.rows.map((row) => <KpiRow key={row.label} row={row} />)}
        <div className="pt-1">
          <KpiRow row={sales.footer} small />
        </div>
      </KpiCard>

      <KpiCard {...purchases}>
        {purchases.rows.map((row) => <KpiRow key={row.label} row={row} />)}
        <div className="mt-1 border-t border-border pt-2">
          <KpiRow row={purchases.footer} small />
        </div>
      </KpiCard>

      <KpiCard {...margin} valueClassName="text-success">
        <div className="h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={margin.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Margin target">
          <div className="h-full rounded-full bg-success" style={{ width: `${margin.progress}%` }} />
        </div>
        <div className="flex flex-col gap-1 pt-1">
          {margin.rows.map((row) => <KpiRow key={row.label} row={row} small />)}
        </div>
      </KpiCard>

      <KpiCard {...debtors}>
        {debtors.rows.map((row) => <KpiRow key={row.label} row={row} />)}
        <KpiActionButton icon={<MessageSquareText aria-hidden className="size-3" />} className="bg-mint/50 text-mint-foreground hover:bg-mint">
          {debtors.action}
        </KpiActionButton>
      </KpiCard>

      <KpiCard {...creditors} captionClassName="text-destructive">
        {creditors.rows.map((row) => <KpiRow key={row.label} row={row} />)}
        <KpiActionButton icon={<Landmark aria-hidden className="size-3" />} className="mt-1 bg-muted text-primary-strong hover:bg-border">
          {creditors.action}
        </KpiActionButton>
      </KpiCard>
    </div>
  );
}

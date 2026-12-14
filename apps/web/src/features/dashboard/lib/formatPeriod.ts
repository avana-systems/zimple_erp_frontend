import type { DashboardOverview } from "@/services/dashboardService";

const DAY = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const YEAR = new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: "UTC" });

/** Month-to-date period with the quarter, e.g. "1 Dec - 26 Dec 2024 (Q3 FY 2024-25)". */
export function formatPeriod({ period, financial_year }: Pick<DashboardOverview, "period" | "financial_year">): string {
  const from = new Date(`${period.from}T00:00:00Z`);
  const to = new Date(`${period.to}T00:00:00Z`);
  const range = `${DAY.format(from)} - ${DAY.format(to)} ${YEAR.format(to)}`;
  return financial_year ? `${range} (${financial_year.quarter_label} FY ${financial_year.fy_label})` : range;
}

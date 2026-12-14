import { DASHBOARD_TENDER_DOTS, DASHBOARD_TENDER_LABELS } from "@zimple/shared";
import type { DashboardTender } from "@/services/dashboardService";
import type { KpiRowData } from "./dashboardTypes";
import { formatAmountShort } from "./formatAmountShort";

/** Sales card tender split, e.g. "UPI / QR  ₹9.20L (50%)". */
export function toTenderRows(tenders: DashboardTender[]): KpiRowData[] {
  return tenders.map((t, i) => ({
    label: DASHBOARD_TENDER_LABELS[t.mop_type] ?? t.mop_type,
    value: t.share_pct === null ? formatAmountShort(t.amount) : `${formatAmountShort(t.amount)} (${Math.round(Number(t.share_pct))}%)`,
    dot: DASHBOARD_TENDER_DOTS[i % DASHBOARD_TENDER_DOTS.length],
  }));
}

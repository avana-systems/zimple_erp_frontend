"use client";

import { CalendarDays } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { useDashboardFilter } from "../hooks/useDashboardFilter";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { formatPeriod } from "../lib/formatPeriod";
import { FilterButton } from "./filterButton";

/** "Accounting Period": month to date up to the chosen as-of date (default today). */
export function PeriodFilter() {
  const { setDate } = useDashboardFilter();
  const overview = useDashboardOverview().data;

  return (
    <FilterButton
      icon={<CalendarDays aria-hidden className="size-4 text-muted-foreground" />}
      label={DASHBOARD_TEXT.accountingPeriod}
      value={overview ? formatPeriod(overview) : DASHBOARD_TEXT.loading}
    >
      <input
        type="date"
        aria-label={DASHBOARD_TEXT.accountingPeriod}
        value={overview?.as_of ?? ""}
        onChange={(e) => setDate(e.target.value)}
        onClick={(e) => e.currentTarget.showPicker?.()}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
    </FilterButton>
  );
}

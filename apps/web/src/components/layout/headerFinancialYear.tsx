"use client";

import { CalendarDays } from "lucide-react";
import { HEADER_TEXT } from "@/lib/constants";
import { useBusinessOverview } from "@/features/dashboard/hooks/useBusinessOverview";
import { Skeleton } from "./skeleton";

/** "FY 2026-27 (Q3)" from the current financial year; hidden when none is set up. */
export function HeaderFinancialYear() {
  const { data, isPending } = useBusinessOverview();
  if (isPending) return <Skeleton className="h-5 w-24 rounded-full" />;
  const year = data?.financial_year;
  if (!year) return null;
  return (
    <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-label font-semibold text-foreground">
      <CalendarDays aria-hidden className="size-3" />
      {HEADER_TEXT.financialYear(year.fy_label, year.quarter_label)}
    </span>
  );
}

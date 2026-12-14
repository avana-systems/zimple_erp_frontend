"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";
import { useDashboardFilter } from "./useDashboardFilter";

/** GET /dashboard/overview for the current filter: header, KPI cards and alerts. */
export function useDashboardOverview() {
  const { scope } = useDashboardFilter();
  return useQuery({ queryKey: DASHBOARD_QUERY_KEYS.overview(scope), queryFn: () => dashboardService.overview(scope) });
}

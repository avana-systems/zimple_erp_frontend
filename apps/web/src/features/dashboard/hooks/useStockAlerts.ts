"use client";

import { useQuery } from "@tanstack/react-query";
import { DASHBOARD_LIMITS } from "@zimple/shared";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";
import { useDashboardFilter } from "./useDashboardFilter";

/** GET /dashboard/stock-alerts: items below their minimum, critical first. */
export function useStockAlerts() {
  const { scope } = useDashboardFilter();
  return useQuery({ queryKey: DASHBOARD_QUERY_KEYS.stockAlerts(scope), queryFn: () => dashboardService.stockAlerts(scope, DASHBOARD_LIMITS.stockAlerts) });
}

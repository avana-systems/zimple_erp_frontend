"use client";

import { useQuery } from "@tanstack/react-query";
import { DASHBOARD_EXPIRY_WINDOW, DASHBOARD_LIMITS } from "@zimple/shared";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";
import { useDashboardFilter } from "./useDashboardFilter";

/** GET /dashboard/expiring-batches for the 30–60 day window. */
export function useExpiringBatches() {
  const { scope } = useDashboardFilter();
  const { fromDays, toDays } = DASHBOARD_EXPIRY_WINDOW;
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.expiringBatches(scope),
    queryFn: () => dashboardService.expiringBatches(scope, fromDays, toDays, DASHBOARD_LIMITS.expiringBatches),
  });
}

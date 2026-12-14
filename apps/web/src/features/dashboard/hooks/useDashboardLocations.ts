"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";
import { useDashboardFilter } from "./useDashboardFilter";

/** GET /dashboard/locations. `allLocations` ignores the location filter (for the location picker). */
export function useDashboardLocations(allLocations = false) {
  const { scope } = useDashboardFilter();
  const query = allLocations ? { date: scope.date } : scope;
  return useQuery({ queryKey: DASHBOARD_QUERY_KEYS.locations(query), queryFn: () => dashboardService.locations(query) });
}

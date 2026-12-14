"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";

const BUSINESS_SCOPE = {};

/** GET /dashboard/overview for the whole business today; header and footer read the financial year and GSP sync from it. */
export function useBusinessOverview() {
  return useQuery({ queryKey: DASHBOARD_QUERY_KEYS.overview(BUSINESS_SCOPE), queryFn: () => dashboardService.overview(BUSINESS_SCOPE) });
}

"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { DASHBOARD_LIMITS } from "@zimple/shared";
import { dashboardService } from "@/services/dashboardService";
import { DASHBOARD_QUERY_KEYS } from "../lib/dashboardQueryKeys";
import { useDashboardFilter } from "./useDashboardFilter";

/** GET /dashboard/sales-feed: one page of the day's bills, optionally only those with a line under an HSN. */
export function useSalesFeed(page: number, hsn: string) {
  const { scope } = useDashboardFilter();
  const query = { ...scope, hsn: hsn || undefined, page, pageSize: DASHBOARD_LIMITS.salesFeedPageSize };
  return useQuery({ queryKey: DASHBOARD_QUERY_KEYS.salesFeed(query), queryFn: () => dashboardService.salesFeed(query), placeholderData: keepPreviousData });
}

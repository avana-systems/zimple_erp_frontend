import type { DashboardScope, SalesFeedQuery } from "@/services/dashboardService";

/** TanStack Query keys for the Dashboard. Everything under `all` is refreshed together. */
export const DASHBOARD_QUERY_KEYS = {
  all: ["dashboard"] as const,
  overview: (scope: DashboardScope) => ["dashboard", "overview", scope] as const,
  locationsAll: ["dashboard", "locations"] as const,
  locations: (scope: DashboardScope) => ["dashboard", "locations", scope] as const,
  stockAlerts: (scope: DashboardScope) => ["dashboard", "stockAlerts", scope] as const,
  expiringBatches: (scope: DashboardScope) => ["dashboard", "expiringBatches", scope] as const,
  salesFeed: (query: SalesFeedQuery) => ["dashboard", "salesFeed", query] as const,
};

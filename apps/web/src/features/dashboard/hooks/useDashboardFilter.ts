"use client";

import { useContext } from "react";
import { DashboardFilterContext } from "../lib/dashboardFilterContext";

/** The dashboard's location / date filter. Must be inside DashboardFilterProvider. */
export function useDashboardFilter() {
  const filter = useContext(DashboardFilterContext);
  if (!filter) throw new Error("useDashboardFilter must be used inside DashboardFilterProvider");
  return filter;
}

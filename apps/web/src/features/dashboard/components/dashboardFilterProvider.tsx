"use client";

import { useMemo, useState, type ReactNode } from "react";
import { DashboardFilterContext } from "../lib/dashboardFilterContext";

/** Holds the dashboard's location and as-of date filter for every panel below it. */
export function DashboardFilterProvider({ children }: { children: ReactNode }) {
  const [locationId, setLocationId] = useState("");
  const [date, setDate] = useState("");

  const value = useMemo(
    () => ({ scope: { location_master_id: locationId || undefined, date: date || undefined }, setLocationId, setDate }),
    [locationId, date],
  );

  return <DashboardFilterContext.Provider value={value}>{children}</DashboardFilterContext.Provider>;
}

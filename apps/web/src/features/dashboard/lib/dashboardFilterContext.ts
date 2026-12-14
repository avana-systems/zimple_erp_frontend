"use client";

import { createContext } from "react";
import type { DashboardScope } from "@/services/dashboardService";

export type DashboardFilter = {
  /** Sent to every dashboard call; empty fields mean "whole business" and "today". */
  scope: DashboardScope;
  setLocationId: (id: string) => void;
  setDate: (date: string) => void;
};

export const DashboardFilterContext = createContext<DashboardFilter | null>(null);

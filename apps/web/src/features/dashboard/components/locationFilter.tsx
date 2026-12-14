"use client";

import { Store } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { useDashboardFilter } from "../hooks/useDashboardFilter";
import { useDashboardLocations } from "../hooks/useDashboardLocations";
import { FilterButton } from "./filterButton";

/** "Selected Operations": one location or the whole business. */
export function LocationFilter() {
  const { scope, setLocationId } = useDashboardFilter();
  const locations = useDashboardLocations(true).data?.locations ?? [];
  const selected = locations.find((l) => l.location_master_id === scope.location_master_id);
  const value = selected?.location_name ?? (locations.length ? DASHBOARD_TEXT.allLocations(locations.length) : DASHBOARD_TEXT.loading);

  return (
    <FilterButton icon={<Store aria-hidden className="size-4 text-muted-foreground" />} label={DASHBOARD_TEXT.selectedOperations} value={value}>
      <select
        aria-label={DASHBOARD_TEXT.selectedOperations}
        value={scope.location_master_id ?? ""}
        onChange={(e) => setLocationId(e.target.value)}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        <option value="">{DASHBOARD_TEXT.allLocations(locations.length)}</option>
        {locations.map((l) => (
          <option key={l.location_master_id} value={l.location_master_id}>
            {l.location_name}
          </option>
        ))}
      </select>
    </FilterButton>
  );
}

"use client";

import { usePosLocations } from "@/features/pos/hooks/usePosLocations";

/** The receiving location: the business's first location. */
export function usePurchaseLocation() {
  const locations = usePosLocations();
  return { ...locations, location: locations.data?.[0] ?? null };
}

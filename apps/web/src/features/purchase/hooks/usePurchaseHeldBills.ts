"use client";

import { useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseLocation } from "./usePurchaseLocation";

/** Held purchase bills at this location ("Recall Held Bills"). */
export function usePurchaseHeldBills() {
  const locationId = usePurchaseLocation().location?.id ?? "";
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.heldBills(locationId),
    queryFn: () => purchaseService.heldBills(locationId),
    enabled: !!locationId,
  });
}

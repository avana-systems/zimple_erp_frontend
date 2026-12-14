"use client";

import { useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseLocation } from "./usePurchaseLocation";

/** Screen header from GET /purchase-entry/context: next bill number, purchaser, GST, badges and whether bills can post. */
export function usePurchaseContext() {
  const locationId = usePurchaseLocation().location?.id ?? "";
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.context(locationId),
    queryFn: () => purchaseService.context(locationId),
    enabled: !!locationId,
  });
}

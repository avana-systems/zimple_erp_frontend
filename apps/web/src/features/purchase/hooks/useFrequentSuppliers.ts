"use client";

import { useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseLocation } from "./usePurchaseLocation";

/** "Pick from frequent catalog": suppliers billed most often at this location lately. */
export function useFrequentSuppliers(enabled: boolean) {
  const locationId = usePurchaseLocation().location?.id ?? "";
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.frequentSuppliers(locationId),
    queryFn: () => purchaseService.frequentSuppliers(locationId),
    enabled: enabled && !!locationId,
  });
}

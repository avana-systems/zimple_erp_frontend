"use client";

import { useQueries } from "@tanstack/react-query";
import { inventoryService } from "@/services/inventoryService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** GST slabs, HSN codes and units, which turn an item into a cart line. Loaded once per session. */
export function useItemReferenceData() {
  return useQueries({
    queries: [
      { queryKey: POS_QUERY_KEYS.taxes, queryFn: inventoryService.taxes, staleTime: Infinity },
      { queryKey: POS_QUERY_KEYS.hsns, queryFn: inventoryService.hsns, staleTime: Infinity },
      { queryKey: POS_QUERY_KEYS.units, queryFn: inventoryService.units, staleTime: Infinity },
    ],
    combine: ([taxes, hsns, units]) => ({
      taxes: taxes.data ?? [],
      hsns: hsns.data ?? [],
      units: units.data ?? [],
      ready: !!(taxes.data && hsns.data && units.data),
    }),
  });
}

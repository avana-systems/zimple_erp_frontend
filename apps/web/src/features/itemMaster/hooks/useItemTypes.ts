"use client";

import { useQuery } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** Active item types; new items get the first stock-tracked one (the form has no item type field). */
export function useItemTypes() {
  return useQuery({
    queryKey: ITEM_QUERY_KEYS.types,
    queryFn: itemMasterService.types,
    staleTime: Infinity,
    select: (types) => {
      const active = types.filter((type) => type.is_active);
      return { types: active, defaultId: (active.find((type) => type.is_stock_tracked) ?? active[0])?.id ?? null };
    },
  });
}

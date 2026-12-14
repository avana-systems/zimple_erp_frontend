"use client";

import { useQuery } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** Active item groups under a category (all groups load once, then filter here). */
export function useItemGroups(categoryId: string) {
  return useQuery({
    queryKey: ITEM_QUERY_KEYS.groups,
    queryFn: itemMasterService.groups,
    staleTime: Infinity,
    select: (groups) => (categoryId ? groups.filter((group) => group.is_active && group.item_category_id === categoryId) : []),
  });
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** Active sub-groups (types) under an item group (all load once, then filter here). */
export function useItemSubGroups(groupId: string) {
  return useQuery({
    queryKey: ITEM_QUERY_KEYS.subGroups,
    queryFn: itemMasterService.subGroups,
    staleTime: Infinity,
    select: (subGroups) => (groupId ? subGroups.filter((subGroup) => subGroup.is_active && subGroup.item_group_id === groupId) : []),
  });
}

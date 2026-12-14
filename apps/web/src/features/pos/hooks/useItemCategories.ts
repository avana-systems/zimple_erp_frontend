"use client";

import { useQuery } from "@tanstack/react-query";
import { inventoryService } from "@/services/inventoryService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** Active item categories, for the Fast Pick tabs. */
export function useItemCategories() {
  return useQuery({
    queryKey: POS_QUERY_KEYS.categories,
    queryFn: inventoryService.categories,
    staleTime: Infinity,
    select: (categories) => categories.filter((category) => category.is_active),
  });
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { inventoryService } from "@/services/inventoryService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** Items in one category, for the Fast Pick tiles. */
export function useCategoryItems(categoryId: string | null) {
  return useQuery({
    queryKey: POS_QUERY_KEYS.categoryItems(categoryId ?? ""),
    queryFn: () => inventoryService.itemsInCategory(categoryId!),
    enabled: !!categoryId,
  });
}

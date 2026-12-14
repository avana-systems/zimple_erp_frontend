"use client";

import { useMutation } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";

/** "Auto" next to Item SKU Code: the next free SKU from the item name and category (e.g. OIL-FOR-001). */
export function useSkuSuggestion() {
  return useMutation({
    mutationFn: ({ itemName, categoryId }: { itemName: string; categoryId: string }) => itemMasterService.skuSuggestion(itemName, categoryId || undefined),
  });
}

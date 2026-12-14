"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** A change to a saved item (barcode, image) followed by reloading its form data and the catalog card. */
export function useItemMutation<V>(itemId: string | null, change: (itemId: string, value: V) => Promise<unknown>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (value: V) => {
      if (!itemId) throw new Error("Save the item first");
      await change(itemId, value);
      return itemMasterService.detail(itemId);
    },
    onSuccess: (item) => {
      queryClient.setQueryData(ITEM_QUERY_KEYS.detail(item.id), item);
      void queryClient.invalidateQueries({ queryKey: ITEM_QUERY_KEYS.catalogAll });
    },
  });
}

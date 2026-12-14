"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** "Duplicate as Variant": copies the item under the same parent product; the copy is returned to edit. */
export function useDuplicateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => itemMasterService.duplicateAsVariant(id),
    onSuccess: (copy) => {
      queryClient.setQueryData(ITEM_QUERY_KEYS.detail(copy.id), copy);
      void queryClient.invalidateQueries({ queryKey: ITEM_QUERY_KEYS.catalogAll });
      void queryClient.invalidateQueries({ queryKey: ITEM_QUERY_KEYS.catalogSummary });
    },
  });
}

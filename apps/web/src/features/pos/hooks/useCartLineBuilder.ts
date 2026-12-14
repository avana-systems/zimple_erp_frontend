"use client";

import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { inventoryService } from "@/services/inventoryService";
import type { CartLineSource } from "../lib/cartLineSource";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { toCartLine } from "../lib/toCartLine";
import { useItemReferenceData } from "./useItemReferenceData";

/**
 * Returns a function that turns a product into a cart line. Search results don't carry the GST slab,
 * HSN or unit, so the item is fetched once (then cached) for those.
 */
export function useCartLineBuilder() {
  const queryClient = useQueryClient();
  const reference = useItemReferenceData();

  return useCallback(
    async (source: CartLineSource) => {
      const item = await queryClient.fetchQuery({
        queryKey: POS_QUERY_KEYS.item(source.itemId),
        queryFn: () => inventoryService.item(source.itemId),
        staleTime: Infinity,
      });
      return toCartLine(item, source, reference);
    },
    [queryClient, reference],
  );
}

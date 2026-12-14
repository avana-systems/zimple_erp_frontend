"use client";

import { useQuery } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** "Verify" next to the HSN code: format, chapter description and the HSN master's default GST slab. */
export function useHsnVerify(code: string) {
  return useQuery({
    queryKey: ITEM_QUERY_KEYS.hsnVerify(code),
    queryFn: () => itemMasterService.hsnVerify(code),
    enabled: !!code,
    staleTime: Infinity,
    retry: false,
  });
}

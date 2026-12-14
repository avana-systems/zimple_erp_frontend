"use client";

import { useQuery } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** The selected item's full form data (none while creating a new SKU). */
export function useItemDetail(id: string | null) {
  return useQuery({ queryKey: ITEM_QUERY_KEYS.detail(id ?? ""), queryFn: () => itemMasterService.detail(id!), enabled: !!id });
}

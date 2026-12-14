"use client";

import { useQuery } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** "1,428 Active SKUs in Stock" and the category chips with counts. */
export function useCatalogSummary() {
  return useQuery({ queryKey: ITEM_QUERY_KEYS.catalogSummary, queryFn: itemMasterService.catalogSummary });
}

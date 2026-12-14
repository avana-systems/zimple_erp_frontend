"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ITEM_CATALOG_PAGE_SIZE } from "@zimple/shared";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** Item Catalog cards, filtered by search (name, SKU, barcode) and category chip. */
export function useItemCatalog(search: string, categoryId: string) {
  const term = search.trim();
  return useQuery({
    queryKey: ITEM_QUERY_KEYS.catalog(term, categoryId),
    queryFn: ({ signal }) =>
      itemMasterService.catalog({ pageSize: ITEM_CATALOG_PAGE_SIZE, ...(term ? { search: term } : {}), ...(categoryId ? { item_category_id: categoryId } : {}) }, signal),
    placeholderData: keepPreviousData,
  });
}

"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { POS_SEARCH_MIN_CHARS } from "@zimple/shared";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";

/** Suppliers whose name, GSTIN or mobile match, once at least POS_SEARCH_MIN_CHARS are typed. */
export function useSupplierSearch(query: string) {
  const search = query.trim();
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.suppliers(search),
    queryFn: ({ signal }) => purchaseService.suppliers(search, signal),
    enabled: search.length >= POS_SEARCH_MIN_CHARS,
    placeholderData: keepPreviousData,
  });
}

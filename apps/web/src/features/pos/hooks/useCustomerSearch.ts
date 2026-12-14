"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { POS_SEARCH_MIN_CHARS } from "@zimple/shared";
import { customerService } from "@/services/customerService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** Saved customers matching a mobile number or name; waits for POS_SEARCH_MIN_CHARS characters. */
export function useCustomerSearch(query: string) {
  const q = query.trim();
  return useQuery({
    queryKey: POS_QUERY_KEYS.customerSearch(q),
    queryFn: () => customerService.search(q),
    enabled: q.length >= POS_SEARCH_MIN_CHARS,
    placeholderData: keepPreviousData,
  });
}

"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { POS_SEARCH_MIN_CHARS } from "@zimple/shared";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { usePosCounter } from "./usePosCounter";

/** Items matching `q` with stock at the counter's location. Runs once `q` has POS_SEARCH_MIN_CHARS characters. */
export function useProductSearch(q: string) {
  const locationId = usePosCounter().data?.location_master_id ?? "";
  const term = q.trim();
  return useQuery({
    queryKey: POS_QUERY_KEYS.productSearch(locationId, term),
    queryFn: ({ signal }) => posService.productSearch(locationId, term, signal),
    enabled: !!locationId && term.length >= POS_SEARCH_MIN_CHARS,
    placeholderData: keepPreviousData,
  });
}

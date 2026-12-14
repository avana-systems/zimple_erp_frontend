"use client";

import { useQuery } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** The counter this till bills from: the first active counter of the business, or null when none exists. */
export function usePosCounter() {
  return useQuery({
    queryKey: POS_QUERY_KEYS.counters,
    queryFn: posService.counters,
    staleTime: Infinity,
    select: (counters) => counters.find((counter) => counter.is_active) ?? null,
  });
}

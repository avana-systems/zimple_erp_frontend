"use client";

import { useQuery } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** POS settings: GST-inclusive pricing, rounding, credit sales, shift rules. */
export function useSalesSettings() {
  return useQuery({ queryKey: POS_QUERY_KEYS.settings, queryFn: posService.settings, staleTime: Infinity });
}

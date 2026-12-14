"use client";

import { useQuery } from "@tanstack/react-query";
import { posService } from "@/services/posService";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";

/** Active payment modes (Cash, UPI, Card, Credit…). */
export function useModesOfPayment() {
  return useQuery({ queryKey: POS_QUERY_KEYS.modesOfPayment, queryFn: posService.modesOfPayment, staleTime: Infinity });
}

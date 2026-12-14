"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Customer types (with hints), loyalty tiers and credit period presets. */
export function useCustomerOptions() {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.options, queryFn: customerService.options, staleTime: Infinity });
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Points balance and its rupee value. */
export function useCustomerLoyalty(id: string | null) {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.loyalty(id ?? ""), queryFn: () => customerService.loyalty(id ?? ""), enabled: !!id });
}

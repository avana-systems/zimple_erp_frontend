"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** The selected customer with header, credit health and supply type. */
export function useCustomerDetail(id: string | null) {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.detail(id ?? ""), queryFn: () => customerService.detail(id ?? ""), enabled: !!id });
}

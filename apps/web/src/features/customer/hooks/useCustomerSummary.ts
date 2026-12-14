"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Directory tab counts. */
export function useCustomerSummary() {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.summary, queryFn: customerService.summary });
}

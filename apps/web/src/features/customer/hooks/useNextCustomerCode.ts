"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** The code a New Customer will probably get (assigned for real on save). */
export function useNextCustomerCode(enabled: boolean) {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.nextCode, queryFn: customerService.nextCode, enabled });
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { CUSTOMER_GSTIN_REGEX } from "@zimple/shared";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Validates a complete GSTIN / UIN as it is typed: check digit, state, PAN and any customer already using it. */
export function useGstinCheck(gstin: string) {
  const code = gstin.trim().toUpperCase();
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEYS.gstinCheck(code),
    queryFn: () => customerService.checkGstin(code),
    enabled: CUSTOMER_GSTIN_REGEX.test(code),
    retry: false,
    staleTime: Infinity,
  });
}

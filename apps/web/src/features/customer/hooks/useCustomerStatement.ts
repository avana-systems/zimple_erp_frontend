"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Ledger Statement for the current financial year to today. */
export function useCustomerStatement(id: string | null, enabled: boolean) {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.statement(id ?? ""), queryFn: () => customerService.statement(id ?? ""), enabled: !!id && enabled });
}

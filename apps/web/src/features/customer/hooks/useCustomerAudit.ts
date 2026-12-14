"use client";

import { useQuery } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** "View / Audit": the customer's change history, newest first. */
export function useCustomerAudit(id: string | null, enabled: boolean) {
  return useQuery({ queryKey: CUSTOMER_QUERY_KEYS.audit(id ?? ""), queryFn: () => customerService.audit(id ?? ""), enabled: !!id && enabled });
}

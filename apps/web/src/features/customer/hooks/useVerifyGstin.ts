"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";

/** Re-checks the saved GSTIN on the GST portal, then reloads the customer. */
export function useVerifyGstin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (customerId: string) => customerService.verifyGstin(customerId),
    onSuccess: (_, customerId) => queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.detail(customerId) }),
  });
}

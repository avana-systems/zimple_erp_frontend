"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { CUSTOMER_QUERY_KEYS } from "../lib/customerQueryKeys";
import type { CustomerForm } from "../lib/customerFormTypes";
import { toSaveCustomerRequest } from "../lib/toSaveCustomerRequest";

/** F10: POST a New Customer or PATCH the one being edited, then refresh the directory and the detail. */
export function useSaveCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ form, customerId }: { form: CustomerForm; customerId: string | null }) => {
      const body = toSaveCustomerRequest(form);
      return customerId ? customerService.update(customerId, body) : customerService.create(body);
    },
    onSuccess: (saved) => {
      void queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.listAll });
      void queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.summary });
      void queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.nextCode });
      void queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.detail(saved.id) });
      void queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.audit(saved.id) });
    },
  });
}

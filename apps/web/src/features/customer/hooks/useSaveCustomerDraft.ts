"use client";

import { useMutation } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import type { CustomerForm } from "../lib/customerFormTypes";

/** Ctrl+S: keeps the form as typed on the server, without validation. */
export function useSaveCustomerDraft() {
  return useMutation({
    mutationFn: ({ form, customerId }: { form: CustomerForm; customerId: string | null }) =>
      customerService.saveDraft({ customer_master_id: customerId ?? undefined, payload: form }),
  });
}

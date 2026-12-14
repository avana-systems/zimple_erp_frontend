"use client";

import { useMutation } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";

/** "WhatsApp Statement": sends the statement summary to the customer's WhatsApp number. */
export function useWhatsappStatement() {
  return useMutation({ mutationFn: (customerId: string) => customerService.sendStatementOnWhatsapp(customerId) });
}

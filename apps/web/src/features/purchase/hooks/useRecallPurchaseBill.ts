"use client";

import { useMutation } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { fromHeldPayload } from "../lib/fromHeldPayload";
import { usePurchaseBill } from "./usePurchaseBill";

/** Loads a held bill back into the entry screen; it stays held until the invoice is saved or held again. */
export function useRecallPurchaseBill() {
  const { dispatch } = usePurchaseBill();
  return useMutation({
    mutationFn: (ref: string) => purchaseService.heldBill(ref),
    onSuccess: (held) => dispatch({ type: "load", bill: fromHeldPayload(held.pending_bill_ref, held.payload) }),
  });
}

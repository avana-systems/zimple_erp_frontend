"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { toPurchaseInvoiceRequest } from "../lib/toPurchaseInvoiceRequest";
import { usePurchaseBill } from "./usePurchaseBill";
import { usePurchaseContext } from "./usePurchaseContext";
import { usePurchaseLocation } from "./usePurchaseLocation";

/** "Save & Post Purchase Bill (F10)": saves and posts the invoice in one call, then starts a new bill. */
export function usePostPurchaseBill() {
  const queryClient = useQueryClient();
  const { bill, dispatch } = usePurchaseBill();
  const locationId = usePurchaseLocation().location?.id;
  const counterId = usePurchaseContext().data?.counter?.counter_master_id;

  return useMutation({
    mutationFn: () => {
      if (!locationId || !bill.supplierId) throw new Error("Select a supplier first");
      return purchaseService.create(toPurchaseInvoiceRequest(bill, { locationId, supplierId: bill.supplierId, counterId, post: true }));
    },
    onSuccess: () => {
      dispatch({ type: "clear" });
      // Next bill number, held-bill badge and the supplier's ledger all moved.
      void queryClient.invalidateQueries({ queryKey: ["purchase"] });
    },
  });
}

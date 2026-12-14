"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PURCHASE_TEXT } from "@zimple/shared";
import { purchaseService } from "@/services/purchaseService";
import { toHeldHeader } from "../lib/toHeldHeader";
import { usePurchaseBill } from "./usePurchaseBill";
import { usePurchaseHeldBills } from "./usePurchaseHeldBills";
import { usePurchaseLocation } from "./usePurchaseLocation";
import { useSupplierPanel } from "./useSupplierPanel";

/** "Hold Bill (F6)": parks the entry as typed (re-holding a recalled bill replaces it) and starts a new one. */
export function useHoldPurchaseBill() {
  const queryClient = useQueryClient();
  const { bill, dispatch } = usePurchaseBill();
  const locationId = usePurchaseLocation().location?.id;
  const heldCount = usePurchaseHeldBills().data?.count ?? 0;
  const supplierName = useSupplierPanel().data?.acc_name;

  return useMutation({
    mutationFn: () => {
      if (!locationId) throw new Error("No location");
      return purchaseService.holdBill(bill.heldRef ?? crypto.randomUUID(), {
        location_master_id: locationId,
        ...(bill.supplierId ? { account_master_id: bill.supplierId } : {}),
        pending_bill_name: supplierName ?? PURCHASE_TEXT.heldName(heldCount + 1),
        ...(bill.invoiceNo.trim() ? { purchase_invoice_no: bill.invoiceNo.trim() } : {}),
        header: toHeldHeader(bill),
        lines: bill.lines,
      });
    },
    onSuccess: () => {
      dispatch({ type: "clear" });
      void queryClient.invalidateQueries({ queryKey: ["purchase", "heldBills"] });
      void queryClient.invalidateQueries({ queryKey: ["purchase", "context"] });
    },
  });
}

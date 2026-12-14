"use client";

import { useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseBill } from "./usePurchaseBill";

/** The chosen supplier's card: vendor code, GSTIN, address, ledger balance, credit limit and terms. */
export function useSupplierPanel() {
  const supplierId = usePurchaseBill().bill.supplierId ?? "";
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.supplierPanel(supplierId),
    queryFn: () => purchaseService.supplierPanel(supplierId),
    enabled: !!supplierId,
  });
}

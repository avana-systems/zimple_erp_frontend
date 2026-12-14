"use client";

import { useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseBill } from "./usePurchaseBill";

/** "Rapid Inward" category chips, ordered by what the chosen supplier has billed. */
export function usePurchaseCategories() {
  const supplierId = usePurchaseBill().bill.supplierId ?? "";
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.categories(supplierId),
    queryFn: () => purchaseService.categories(supplierId || undefined),
  });
}

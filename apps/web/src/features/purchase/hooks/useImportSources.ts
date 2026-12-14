"use client";

import { useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseBill } from "./usePurchaseBill";

/** The chosen supplier's unbilled GRNs and POs with quantity left to bill. */
export function useImportSources(enabled: boolean) {
  const supplierId = usePurchaseBill().bill.supplierId ?? "";
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.importSources(supplierId),
    queryFn: () => purchaseService.importSources(supplierId),
    enabled: enabled && !!supplierId,
  });
}

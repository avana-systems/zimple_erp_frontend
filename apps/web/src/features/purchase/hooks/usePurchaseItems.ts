"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { purchaseService } from "@/services/purchaseService";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { usePurchaseBill } from "./usePurchaseBill";
import { usePurchaseLocation } from "./usePurchaseLocation";

/** Items matching a search or a category, with the chosen supplier's last rate and stock at this location. */
export function usePurchaseItems({ search = "", categoryId = "" }: { search?: string; categoryId?: string }) {
  const locationId = usePurchaseLocation().location?.id ?? "";
  const supplierId = usePurchaseBill().bill.supplierId ?? "";
  const term = search.trim();
  return useQuery({
    queryKey: PURCHASE_QUERY_KEYS.items(locationId, supplierId, term, categoryId),
    queryFn: ({ signal }) =>
      purchaseService.items(
        {
          location_master_id: locationId,
          ...(supplierId ? { account_master_id: supplierId } : {}),
          ...(term ? { search: term } : {}),
          ...(categoryId ? { item_category_id: categoryId } : {}),
        },
        signal,
      ),
    enabled: !!locationId && (!!term || !!categoryId),
    placeholderData: keepPreviousData,
  });
}

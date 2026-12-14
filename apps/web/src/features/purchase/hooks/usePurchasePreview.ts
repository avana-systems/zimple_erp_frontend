"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { PURCHASE_PREVIEW_DEBOUNCE_MS } from "@zimple/shared";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { purchaseService } from "@/services/purchaseService";
import { isLineReady } from "../lib/isLineReady";
import { PURCHASE_QUERY_KEYS } from "../lib/purchaseQueryKeys";
import { toPurchaseInvoiceRequest } from "../lib/toPurchaseInvoiceRequest";
import { usePurchaseBill } from "./usePurchaseBill";
import { usePurchaseContext } from "./usePurchaseContext";
import { usePurchaseLocation } from "./usePurchaseLocation";

/**
 * Live "Settlement & Terms" from POST /purchase-invoices/preview: GST per line, totals, round off and tax slabs.
 * Runs once a supplier is chosen and every row has a quantity and rate, a moment after the last edit.
 */
export function usePurchasePreview() {
  const { bill } = usePurchaseBill();
  const locationId = usePurchaseLocation().location?.id ?? "";
  const counterId = usePurchaseContext().data?.counter?.counter_master_id;
  const ready = !!locationId && !!bill.supplierId && bill.lines.length > 0 && bill.lines.every(isLineReady);
  const body = ready ? JSON.stringify(toPurchaseInvoiceRequest(bill, { locationId, supplierId: bill.supplierId!, counterId })) : "";
  const debounced = useDebouncedValue(body, PURCHASE_PREVIEW_DEBOUNCE_MS);

  const query = useQuery({
    queryKey: PURCHASE_QUERY_KEYS.preview(debounced),
    queryFn: ({ signal }) => purchaseService.preview(JSON.parse(debounced), signal),
    enabled: !!debounced && debounced === body,
    placeholderData: keepPreviousData,
    retry: false,
  });

  // Only figures for the bill as it is now; older ones would show the wrong totals.
  const current = !!body && debounced === body;
  return { ...query, data: current ? query.data : undefined, error: current ? query.error : null, ready, pending: !!body && !current };
}

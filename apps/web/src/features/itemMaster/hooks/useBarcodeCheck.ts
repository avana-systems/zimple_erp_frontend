"use client";

import { useQuery } from "@tanstack/react-query";
import { ITEM_BARCODE_MIN_CHARS, POS_SEARCH_DEBOUNCE_MS } from "@zimple/shared";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { itemMasterService } from "@/services/itemMasterService";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";

/** EAN / UPC field: GS1 check digit and whether another item already uses the code. */
export function useBarcodeCheck(barcode: string, itemId: string | null) {
  const code = useDebouncedValue(barcode.trim(), POS_SEARCH_DEBOUNCE_MS);
  return useQuery({
    queryKey: ITEM_QUERY_KEYS.barcodeCheck(code, itemId ?? ""),
    queryFn: ({ signal }) => itemMasterService.barcodeCheck(code, itemId ?? undefined, signal),
    enabled: code.length >= ITEM_BARCODE_MIN_CHARS,
    retry: false,
  });
}

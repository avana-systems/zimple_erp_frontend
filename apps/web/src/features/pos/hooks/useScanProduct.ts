"use client";

import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { POS_TEXT } from "@zimple/shared";
import { posService } from "@/services/posService";
import { toApiError } from "@/services/toApiError";
import { findScannedProduct } from "../lib/findScannedProduct";
import { POS_QUERY_KEYS } from "../lib/posQueryKeys";
import { toSearchSource } from "../lib/toSearchSource";
import { useAddToCart } from "./useAddToCart";
import { usePosCounter } from "./usePosCounter";

/** Adds the product for a scanned (or typed) barcode / SKU; `error` explains a code that matched nothing. */
export function useScanProduct() {
  const queryClient = useQueryClient();
  const locationId = usePosCounter().data?.location_master_id ?? "";
  const { add, error: addError } = useAddToCart();
  const [error, setError] = useState<string | null>(null);

  const scan = useCallback(
    async (raw: string) => {
      const code = raw.trim();
      if (!code || !locationId) return;
      try {
        const results = await queryClient.fetchQuery({
          queryKey: POS_QUERY_KEYS.productSearch(locationId, code),
          queryFn: () => posService.productSearch(locationId, code),
        });
        const match = findScannedProduct(results, code);
        if (!match) return setError(`${POS_TEXT.notFound} "${code}"`);
        setError(null);
        await add(toSearchSource(match, code));
      } catch (e) {
        setError(toApiError(e).message);
      }
    },
    [add, locationId, queryClient],
  );

  return { scan, error: error ?? addError };
}

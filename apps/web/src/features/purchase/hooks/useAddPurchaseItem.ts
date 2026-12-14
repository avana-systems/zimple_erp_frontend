"use client";

import { useState } from "react";
import { purchaseService, type PurchaseItem } from "@/services/purchaseService";
import { toApiError } from "@/services/toApiError";
import { toPurchaseLine } from "../lib/toPurchaseLine";
import { usePurchaseBill } from "./usePurchaseBill";
import { usePurchaseLocation } from "./usePurchaseLocation";

/** Adds a row by barcode / EAN / SKU (GET /purchase-entry/items/scan) or from a search result. */
export function useAddPurchaseItem() {
  const { bill, dispatch } = usePurchaseBill();
  const locationId = usePurchaseLocation().location?.id;
  const [error, setError] = useState<string | null>(null);

  const scan = async (code: string) => {
    const value = code.trim();
    if (!value) return false;
    try {
      const result = await purchaseService.scan(value, {
        ...(locationId ? { location_master_id: locationId } : {}),
        ...(bill.supplierId ? { account_master_id: bill.supplierId } : {}),
      });
      dispatch({ type: "addLine", line: toPurchaseLine(result) });
      setError(null);
      return true;
    } catch (e) {
      setError(toApiError(e).message);
      return false;
    }
  };

  const add = (item: PurchaseItem) => {
    dispatch({ type: "addLine", line: toPurchaseLine({ item, lot: null }) });
    setError(null);
  };

  return { scan, add, error };
}

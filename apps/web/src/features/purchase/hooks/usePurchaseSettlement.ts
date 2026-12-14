"use client";

import { useMemo } from "react";
import type { PurchaseSettlement } from "@/services/purchaseService";
import { estimateSettlement } from "../lib/estimateSettlement";
import { usePurchaseBill } from "./usePurchaseBill";
import { usePurchaseLocation } from "./usePurchaseLocation";
import { useSupplierPanel } from "./useSupplierPanel";

/**
 * Figures to show for the bill: the backend preview when it has them, otherwise a browser estimate.
 * Inter-state (IGST) when the supplier's GSTIN state differs from this location's state.
 */
export function usePurchaseSettlement(preview: PurchaseSettlement | undefined) {
  const { lines } = usePurchaseBill().bill;
  const locationState = usePurchaseLocation().location?.state_code ?? "";
  const supplierState = useSupplierPanel().data?.acc_gstin?.slice(0, 2) ?? "";
  const interState = !!supplierState && !!locationState && supplierState !== locationState;
  const estimate = useMemo(() => (lines.length ? estimateSettlement(lines, interState) : undefined), [lines, interState]);
  return { settlement: preview ?? estimate, estimated: !preview && !!estimate };
}

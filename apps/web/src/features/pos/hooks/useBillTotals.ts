"use client";

import { useMemo } from "react";
import { computeSalesLine, computeSalesTotals, roundHalfUp, toPaise } from "@zimple/shared";
import { usePosBill } from "./usePosBill";
import { usePosLocation } from "./usePosLocation";
import { useSalesSettings } from "./useSalesSettings";

/**
 * Live GST and totals for the cart, worked out like the backend does: GST-inclusive or not per the sales
 * settings, IGST when the customer is in another state, rounded to the settings' step.
 */
export function useBillTotals() {
  const { bill } = usePosBill();
  const settings = useSalesSettings().data;
  const locationState = usePosLocation().data?.state_code;

  return useMemo(() => {
    const customerState = bill.customer?.stateCode;
    const interState = !!(customerState && locationState && customerState !== locationState);
    const inclusive = settings?.price_includes_tax ?? true;
    const lines = bill.lines.map((line) => ({
      line,
      tax: computeSalesLine({ qty: line.qty, ratePaise: line.ratePaise, gstRate: line.gstRate, cessRate: line.cessRate, inclusive, interState }),
    }));
    const taxes = lines.map((l) => l.tax);
    const roundTo = toPaise(settings?.round_off_to ?? "0");
    // F8 Disc % applies to the bill amount before rounding.
    const beforeDiscount = computeSalesTotals(taxes, 0);
    const discountPaise = roundHalfUp(beforeDiscount.total * (bill.billDiscountPct / 100));
    const totals = computeSalesTotals(taxes, roundTo, 0, discountPaise);
    const units = bill.lines.reduce((sum, line) => sum + line.qty, 0);
    return { lines, totals, interState, units };
  }, [bill.lines, bill.customer, bill.billDiscountPct, settings, locationState]);
}

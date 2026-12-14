import { roundHalfUp, toPaise } from "@zimple/shared";
import type { PurchaseLine } from "./purchaseTypes";

/** Net inward total of a row in paise (qty × rate − disc %, plus GST), shown until the backend preview arrives. */
export function estimateLineTotal(line: PurchaseLine): number {
  const qty = Number.parseFloat(line.item_child_qty) || 0;
  const gross = qty * toPaise(line.item_child_purchase_rate);
  const taxable = gross * (1 - (Number.parseFloat(line.discount_pct) || 0) / 100);
  return roundHalfUp(taxable * (1 + (Number.parseFloat(line.gst_rate) || 0) / 100));
}

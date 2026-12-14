import type { PurchaseLine } from "./purchaseTypes";

/** A row the backend can price: a quantity above zero and a purchase rate. */
export function isLineReady(line: PurchaseLine): boolean {
  return (Number.parseFloat(line.item_child_qty) || 0) > 0 && line.item_child_purchase_rate.trim() !== "";
}

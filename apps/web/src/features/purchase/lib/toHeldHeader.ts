import type { PurchaseBillState } from "./purchaseTypes";

/** The bill's header fields, stored as the held bill's `header` and restored on recall. */
export function toHeldHeader({ supplierId, invoiceNo, invoiceDate, paymentMode, paymentReference, link }: PurchaseBillState) {
  return { supplierId, invoiceNo, invoiceDate, paymentMode, paymentReference, link };
}

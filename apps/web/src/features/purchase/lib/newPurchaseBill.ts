import type { PurchaseBillState } from "./purchaseTypes";
import { todayIso } from "./todayIso";

/** An empty bill dated today, on credit. */
export function newPurchaseBill(): PurchaseBillState {
  return {
    supplierId: null,
    invoiceNo: "",
    invoiceDate: todayIso(),
    paymentMode: "credit",
    paymentReference: "",
    link: null,
    lines: [],
    heldRef: null,
    lastAdded: null,
  };
}

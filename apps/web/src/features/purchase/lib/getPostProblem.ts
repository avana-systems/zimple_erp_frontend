import { PURCHASE_TEXT } from "@zimple/shared";
import type { PurchaseBillState } from "./purchaseTypes";

/** Why the bill can't be posted yet, or null when it can. */
export function getPostProblem(bill: PurchaseBillState): string | null {
  if (!bill.supplierId) return PURCHASE_TEXT.noSupplierTitle;
  if (!bill.invoiceNo.trim()) return PURCHASE_TEXT.needsBillNo;
  const noBatch = bill.lines.find((line) => line.item_is_batch_tracked && !line.batch_no.trim());
  if (noBatch) return PURCHASE_TEXT.needsBatch(noBatch.item_name);
  const noExpiry = bill.lines.find((line) => line.item_is_expiry_tracked && !line.expiry_date);
  if (noExpiry) return PURCHASE_TEXT.needsExpiry(noExpiry.item_name);
  if (bill.paymentMode === "cheque" && !bill.paymentReference.trim()) return PURCHASE_TEXT.needsReference;
  return null;
}

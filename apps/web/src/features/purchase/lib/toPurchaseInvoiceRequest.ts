import type { PurchaseInvoiceRequest } from "@/services/purchaseService";
import type { PurchaseBillState } from "./purchaseTypes";
import { toLineRequest } from "./toLineRequest";

type RequestContext = { locationId: string; supplierId: string; counterId?: string; post?: boolean };

/** The bill as POST /purchase-invoices (and /preview) takes it. */
export function toPurchaseInvoiceRequest(bill: PurchaseBillState, { locationId, supplierId, counterId, post }: RequestContext): PurchaseInvoiceRequest {
  const { link } = bill;
  return {
    location_master_id: locationId,
    account_master_id: supplierId,
    ...(bill.invoiceNo.trim() ? { purchase_invoice_no: bill.invoiceNo.trim() } : {}),
    purchase_invoice_date: bill.invoiceDate,
    ...(link?.kind === "challan" ? { purchase_challan_register_id: link.id } : {}),
    ...(link?.orderId ? { purchase_order_register_id: link.orderId } : {}),
    payment_mode: bill.paymentMode,
    ...(bill.paymentReference.trim() ? { payment_reference_no: bill.paymentReference.trim() } : {}),
    ...(counterId ? { counter_master_id: counterId } : {}),
    ...(bill.heldRef && post ? { pending_bill_ref: bill.heldRef } : {}),
    ...(post ? { post: true } : {}),
    lines: bill.lines.map(toLineRequest),
  };
}

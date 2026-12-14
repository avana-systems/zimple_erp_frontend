import { DASHBOARD_TEXT } from "@zimple/shared";
import type { SalesFeedBill } from "@/services/dashboardService";
import type { InvoiceStatus } from "./dashboardTypes";
import { formatAmountShort } from "./formatAmountShort";

/** Picks the Status / Dispatch badge: cancelled, e-way generated, money still due, UPI, or paid. */
export function toInvoiceStatus(bill: SalesFeedBill): InvoiceStatus {
  const modes = bill.payment_modes ?? [];
  if (bill.status === "cancelled") return { kind: "cancelled", label: DASHBOARD_TEXT.cancelled };
  if (bill.eway_bill_no) return { kind: "eway", label: DASHBOARD_TEXT.eway, note: DASHBOARD_TEXT.ewbNote(bill.eway_bill_no) };
  if (bill.payment_status !== "paid") {
    const days = bill.customer_credit_days;
    return { kind: "credit", label: days ? DASHBOARD_TEXT.creditTerm(days) : DASHBOARD_TEXT.due(formatAmountShort(bill.balance_due)) };
  }
  if (modes.length === 1 && /upi/i.test(modes[0])) return { kind: "upi", label: modes[0] };
  return {
    kind: "paid",
    label: modes.length ? DASHBOARD_TEXT.paidVia(modes.join(", ")) : DASHBOARD_TEXT.paid,
    note: bill.irn_ack_no ? DASHBOARD_TEXT.irnNote(bill.irn_ack_no) : "",
  };
}

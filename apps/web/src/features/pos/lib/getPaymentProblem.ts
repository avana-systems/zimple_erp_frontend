import { POS_TEXT } from "@zimple/shared";
import type { BillPayment } from "./billPayment";
import type { BillCustomer } from "./posTypes";

/** Why the bill can't be paid this way yet, or null when it can. */
export function getPaymentProblem(payment: BillPayment, payablePaise: number, customer: BillCustomer | null): string | null {
  if (payment.type === "cash" && payment.tenderedPaise < payablePaise) return POS_TEXT.shortTender;
  if (payment.type === "credit" && !(customer?.id && customer.allowCredit)) return POS_TEXT.khataNeedsCustomer;
  return null;
}

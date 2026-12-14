import { toRupeeString } from "@zimple/shared";
import type { Counter, ModeOfPayment } from "@/services/posService";
import type { CreateBillRequest, SalesPaymentRequest } from "@/services/salesService";
import type { BillPayment } from "./billPayment";
import { formatQty } from "./formatQty";
import type { PosBillState } from "./posTypes";

type BillContext = { counter: Counter; modes: ModeOfPayment[]; payablePaise: number; discountPaise: number; clientBillUuid: string };

/**
 * The cart as the backend's POST /sales-registers body. Cash sends what was tendered (the backend works out
 * the change); UPI and card send the amount payable; Khata sends no payment, so it all goes on credit.
 */
export function toCreateBillRequest(bill: PosBillState, payment: BillPayment, { counter, modes, payablePaise, discountPaise, clientBillUuid }: BillContext): CreateBillRequest {
  const mode = modes.find((m) => m.mop_type === payment.type);
  const amount = payment.type === "cash" ? payment.tenderedPaise : payablePaise;
  const payments: SalesPaymentRequest[] =
    payment.type === "credit" || !mode ? [] : [{ mode_of_payment_id: mode.id, amount: toRupeeString(amount), ...(payment.reference ? { reference_no: payment.reference } : {}) }];
  const customer = bill.customer;

  return {
    location_master_id: counter.location_master_id,
    counter_master_id: counter.id,
    ...(customer?.id
      ? { customer_master_id: customer.id }
      : { customer_name: customer?.name || undefined, customer_phone: customer?.phone || undefined }),
    lines: bill.lines.map((line) => ({
      item_master_id: line.itemId,
      ...(line.lotId ? { item_child_barcode_id: line.lotId } : {}),
      item_qty: formatQty(line.qty),
      item_sale_rate: toRupeeString(line.ratePaise),
    })),
    ...(discountPaise > 0 ? { other_discounts: toRupeeString(discountPaise) } : {}),
    payments,
    client_bill_uuid: clientBillUuid,
    ...(bill.heldRef ? { pending_bill_ref: bill.heldRef } : {}),
  };
}

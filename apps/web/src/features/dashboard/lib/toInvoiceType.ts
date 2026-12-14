import { DASHBOARD_TEXT } from "@zimple/shared";
import type { SalesFeedBill } from "@/services/dashboardService";

/** Second line under the bill number: the sales type, else B2B / inter-state / retail with the counter. */
export function toInvoiceType(bill: SalesFeedBill): string {
  if (bill.sales_type_name) return bill.sales_type_name;
  if (bill.is_b2b) return bill.is_inter_state ? DASHBOARD_TEXT.interStateB2b : DASHBOARD_TEXT.b2bInvoice;
  return bill.counter_name ? `${DASHBOARD_TEXT.retailPos} (${bill.counter_name})` : DASHBOARD_TEXT.retailPos;
}

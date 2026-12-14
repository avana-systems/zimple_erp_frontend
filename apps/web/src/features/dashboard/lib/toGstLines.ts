import type { SalesFeedBill } from "@/services/dashboardService";
import { formatAmount } from "./formatAmount";

/** GST Breakup cell: IGST for inter-state bills, else CGST + SGST, plus cess when charged. */
export function toGstLines(bill: SalesFeedBill): string[] {
  const lines = Number(bill.igst_amount) > 0
    ? [`IGST: ${formatAmount(bill.igst_amount)}`]
    : [`CGST: ${formatAmount(bill.cgst_amount)}`, `SGST: ${formatAmount(bill.sgst_amount)}`];
  if (Number(bill.cess_amount) > 0) lines.push(`Cess: ${formatAmount(bill.cess_amount)}`);
  return lines;
}

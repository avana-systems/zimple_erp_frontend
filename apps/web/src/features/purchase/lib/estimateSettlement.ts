import { roundHalfUp, toPaise, toRupeeString } from "@zimple/shared";
import type { PurchaseSettlement, TaxSlab } from "@/services/purchaseService";
import type { PurchaseLine } from "./purchaseTypes";

/**
 * Settlement worked out in the browser with the backend's rules (purchase-tax.util.ts: qty × rate − disc %, then
 * CGST and SGST each rounded at rate / 2, round off to the rupee) so totals show as soon as a line is added.
 * POST /purchase-invoices/preview replaces it once a supplier is chosen and every row is complete; cess is left to the backend.
 */
export function estimateSettlement(lines: PurchaseLine[], interState: boolean): PurchaseSettlement {
  const slabs = new Map<string, { taxable: number; cgst: number; sgst: number; igst: number }>();
  const totals = { taxable: 0, cgst: 0, sgst: 0, igst: 0, discount: 0, qty: 0, free: 0 };

  const rows = lines.map((line) => {
    const qty = Number.parseFloat(line.item_child_qty) || 0;
    const gstRate = Number.parseFloat(line.gst_rate) || 0;
    const gross = roundHalfUp(qty * toPaise(line.item_child_purchase_rate));
    const discount = roundHalfUp((gross * (Number.parseFloat(line.discount_pct) || 0)) / 100);
    const taxable = gross - discount;
    const half = interState ? 0 : roundHalfUp((taxable * gstRate) / 200);
    const igst = interState ? roundHalfUp((taxable * gstRate) / 100) : 0;
    const tax = { taxable, discount, cgst: half, sgst: half, igst, total: taxable + half * 2 + igst };
    totals.taxable += tax.taxable;
    totals.cgst += tax.cgst;
    totals.sgst += tax.sgst;
    totals.igst += tax.igst;
    totals.discount += tax.discount;
    totals.qty += qty;
    totals.free += Number.parseFloat(line.item_child_free_qty) || 0;
    const slab = slabs.get(String(gstRate)) ?? { taxable: 0, cgst: 0, sgst: 0, igst: 0 };
    slabs.set(String(gstRate), { taxable: slab.taxable + tax.taxable, cgst: slab.cgst + tax.cgst, sgst: slab.sgst + tax.sgst, igst: slab.igst + tax.igst });
    return { taxable_value: toRupeeString(tax.taxable), line_total: toRupeeString(tax.total) };
  });

  const gross = totals.taxable + totals.cgst + totals.sgst + totals.igst;
  const net = roundHalfUp(gross / 100) * 100;
  const taxSlabs: TaxSlab[] = [...slabs].map(([rate, s]) => ({
    gst_rate: rate,
    taxable_value: toRupeeString(s.taxable),
    cgst_amount: toRupeeString(s.cgst),
    sgst_amount: toRupeeString(s.sgst),
    igst_amount: toRupeeString(s.igst),
    cess_amount: "0.00",
  }));

  return {
    is_inter_state: interState,
    taxable_amount: toRupeeString(totals.taxable),
    cgst_amount: toRupeeString(totals.cgst),
    sgst_amount: toRupeeString(totals.sgst),
    igst_amount: toRupeeString(totals.igst),
    cess_amount: "0.00",
    round_off: toRupeeString(net - gross),
    net_amount: toRupeeString(net),
    lines: rows,
    summary: {
      line_count: lines.length,
      total_billed_qty: String(totals.qty),
      total_free_qty: String(totals.free),
      total_units: String(totals.qty + totals.free),
      total_discount: toRupeeString(totals.discount),
      tax_slabs: taxSlabs,
    },
  };
}

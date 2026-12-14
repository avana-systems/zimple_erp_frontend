import { roundHalfUp } from './roundHalfUp';

export type SalesLineInput = {
  qty: number;
  /** Selling rate per unit, in paise. */
  ratePaise: number;
  /** Line discount %, wins over discountPaise. */
  discountPct?: number;
  discountPaise?: number;
  gstRate: number;
  cessRate: number;
  /** Rate already contains GST (retail MRP style). */
  inclusive: boolean;
  interState: boolean;
};

/** All amounts in paise. */
export type SalesLineTax = {
  gross: number;
  discount: number;
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  total: number;
};

/**
 * GST on one sales line, the same way the backend works it out (sales-tax.util.ts), so the POS can show
 * totals before saving. Inclusive rates are split back into taxable value + tax; exclusive rates add tax on
 * top. CGST/SGST halves intra-state, IGST inter-state. The saved bill's figures are the final ones.
 */
export function computeSalesLine(input: SalesLineInput): SalesLineTax {
  const gross = roundHalfUp(input.qty * input.ratePaise);
  const discount = Math.min(gross, input.discountPct ? roundHalfUp((gross * input.discountPct) / 100) : (input.discountPaise ?? 0));
  const net = gross - discount;

  let taxable: number;
  let cess: number;
  let gst: number;
  if (input.inclusive) {
    taxable = roundHalfUp((net * 100) / (100 + input.gstRate + input.cessRate));
    cess = roundHalfUp((taxable * input.cessRate) / 100);
    gst = net - taxable - cess;
  } else {
    taxable = net;
    cess = roundHalfUp((taxable * input.cessRate) / 100);
    gst = roundHalfUp((taxable * input.gstRate) / 100);
  }

  const cgst = input.interState ? 0 : roundHalfUp(gst / 2);
  const sgst = input.interState ? 0 : gst - cgst;
  const igst = input.interState ? gst : 0;

  return { gross, discount, taxable, cgst, sgst, igst, cess, total: taxable + cgst + sgst + igst + cess };
}

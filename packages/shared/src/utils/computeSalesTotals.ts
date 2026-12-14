import type { SalesLineTax } from './computeSalesLine';
import { roundHalfUp } from './roundHalfUp';

/** Bill totals in paise. */
export type SalesTotals = SalesLineTax & {
  otherCharges: number;
  otherDiscounts: number;
  roundOff: number;
  /** Amount payable after other charges, bill discount and rounding. */
  payable: number;
};

const ZERO_LINE: SalesLineTax = { gross: 0, discount: 0, taxable: 0, cgst: 0, sgst: 0, igst: 0, cess: 0, total: 0 };

/**
 * Bill totals, as the backend computes them: line totals plus other charges, minus the bill discount,
 * rounded to the nearest `roundToPaise` (0 = no rounding).
 */
export function computeSalesTotals(lines: SalesLineTax[], roundToPaise: number, otherCharges = 0, otherDiscounts = 0): SalesTotals {
  const sum = lines.reduce<SalesLineTax>(
    (acc, line) => ({
      gross: acc.gross + line.gross,
      discount: acc.discount + line.discount,
      taxable: acc.taxable + line.taxable,
      cgst: acc.cgst + line.cgst,
      sgst: acc.sgst + line.sgst,
      igst: acc.igst + line.igst,
      cess: acc.cess + line.cess,
      total: acc.total + line.total,
    }),
    ZERO_LINE,
  );
  const beforeRound = Math.max(0, sum.total + otherCharges - otherDiscounts);
  const payable = roundToPaise > 0 ? roundHalfUp(beforeRound / roundToPaise) * roundToPaise : beforeRound;

  return { ...sum, otherCharges, otherDiscounts, roundOff: payable - beforeRound, payable };
}

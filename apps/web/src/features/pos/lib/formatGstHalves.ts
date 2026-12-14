/** GST rates as their CGST/SGST halves for the settlement labels: [5, 18] → "2.5% + 9%". */
export function formatGstHalves(rates: number[]): string {
  return rates.map((rate) => `${rate / 2}%`).join(" + ");
}

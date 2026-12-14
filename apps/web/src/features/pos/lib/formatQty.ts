/** Quantity without trailing zeros: 2 → "2", 1.25 → "1.25", 0.500 → "0.5". */
export function formatQty(qty: number): string {
  return Number.parseFloat(qty.toFixed(3)).toString();
}

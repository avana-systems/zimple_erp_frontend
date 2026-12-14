/** Backend quantity string + unit, e.g. ("42.000", "Pcs") → "42 Pcs". */
export function formatQty(qty: string, unit: string | null): string {
  const value = Number(qty).toLocaleString("en-IN", { maximumFractionDigits: 3 });
  return unit ? `${value} ${unit}` : value;
}

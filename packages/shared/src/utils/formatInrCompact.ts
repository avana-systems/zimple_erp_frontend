const LAKH = 100_000;
const CRORE = 10_000_000;

/** Short Indian rupees for dashboards: 245_00_000 → '₹2.45 Cr', 920_000 → '₹9.20L', 34_120 → '₹34,120'. */
export function formatInrCompact(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (abs >= CRORE) return `${sign}₹${(abs / CRORE).toFixed(2)} Cr`;
  if (abs >= LAKH) return `${sign}₹${(abs / LAKH).toFixed(2)}L`;
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}

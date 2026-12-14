import { formatINR } from "@zimple/shared";

/** Backend money string → full rupees, e.g. "1842850.00" → "₹18,42,850". */
export function formatAmount(amount: string): string {
  return formatINR(Number(amount));
}

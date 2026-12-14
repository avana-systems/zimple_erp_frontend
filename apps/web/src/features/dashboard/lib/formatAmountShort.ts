import { formatInrCompact } from "@zimple/shared";

/** Backend money string → short rupees, e.g. "920000.00" → "₹9.20L". */
export function formatAmountShort(amount: string): string {
  return formatInrCompact(Number(amount));
}

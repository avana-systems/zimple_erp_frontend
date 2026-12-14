import { formatRupees, toPaise } from "@zimple/shared";

/** A backend decimal amount ("140.95") as rupees: "₹140.95". */
export function formatAmount(value: string | number | null | undefined): string {
  return formatRupees(toPaise(value));
}

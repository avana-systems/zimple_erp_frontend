import type { PurchaseLine } from "./purchaseTypes";

/** Total of one quantity field across the grid (blank or invalid counts as 0). */
export function sumLineQty(lines: PurchaseLine[], field: "item_child_qty" | "item_child_free_qty"): number {
  return lines.reduce((sum, line) => sum + (Number.parseFloat(line[field]) || 0), 0);
}

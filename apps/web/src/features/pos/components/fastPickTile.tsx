import type { Item } from "@/services/inventoryService";
import { formatAmount } from "../lib/formatAmount";

/** One Fast Pick item: product code, name and price per unit. */
export function FastPickTile({ item, unit, onPick }: { item: Item; unit: string | null; onPick: () => void }) {
  return (
    <button type="button" onClick={onPick} className="flex min-h-20 flex-col gap-1 rounded-lg bg-secondary p-2 text-left hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/40">
      <span className="self-end text-3xs font-semibold text-muted-foreground">{item.item_master_product_code}</span>
      <span className="line-clamp-2 text-xs font-medium text-foreground">{item.item_name}</span>
      <span className="mt-auto text-2xs font-bold text-primary-strong">
        {formatAmount(item.item_default_sales_rate)}
        {unit && <span className="font-semibold"> /{unit}</span>}
      </span>
    </button>
  );
}

import { Boxes } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import type { PurchaseCategory } from "@/services/purchaseService";

/** One "Rapid Inward" category: name, SKU count and its common HSN (or its GST rate). */
export function CategoryTile({ category, selected, onClick }: { category: PurchaseCategory; selected: boolean; onClick: () => void }) {
  const rates = category.gst_rates ?? [];
  const detail = category.common_hsn ? PURCHASE_TEXT.hsn(category.common_hsn) : rates.length === 1 ? PURCHASE_TEXT.gstRate(String(Number.parseFloat(rates[0]))) : null;

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn("flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left hover:bg-muted", selected ? "bg-muted ring-2 ring-primary/40" : "bg-secondary")}
    >
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-xs font-semibold text-foreground">{category.item_category_name}</span>
        <span className="truncate text-3xs text-muted-foreground">{[PURCHASE_TEXT.skus(category.sku_count), detail].filter(Boolean).join(" • ")}</span>
      </span>
      <Boxes aria-hidden className="size-4 shrink-0 text-foreground" />
    </button>
  );
}

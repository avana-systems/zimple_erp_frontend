import { ITEM_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import type { CatalogSummary } from "@/services/itemMasterService";

type CatalogCategoryChipsProps = { categories: CatalogSummary["categories"]; selectedId: string; onSelect: (id: string) => void };

/** "All SKUs" then one chip per category with its item count, e.g. "Edible Oils (184)". */
export function CatalogCategoryChips({ categories, selectedId, onSelect }: CatalogCategoryChipsProps) {
  const chips = [
    { id: "", label: ITEM_TEXT.allSkus },
    ...categories.flatMap((c) => (c.item_category_id ? [{ id: c.item_category_id, label: `${c.item_category_name} (${c.item_count})` }] : [])),
  ];
  return (
    <div className="flex shrink-0 gap-1.5 overflow-x-auto pb-1">
      {chips.map((chip) => (
        <button
          key={chip.id || "all"}
          type="button"
          aria-pressed={chip.id === selectedId}
          onClick={() => onSelect(chip.id)}
          className={cn(
            "shrink-0 rounded-full px-2.5 py-1 text-3xs font-semibold whitespace-nowrap",
            chip.id === selectedId ? "bg-primary text-white" : "bg-secondary text-muted-foreground hover:bg-muted",
          )}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}

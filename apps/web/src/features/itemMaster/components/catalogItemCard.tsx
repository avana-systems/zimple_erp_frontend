import { Barcode, Warehouse } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Pill, type Tone } from "@/components/layout/pill";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { formatQty } from "@/features/pos/lib/formatQty";
import { cn } from "@/lib/utils/cn";
import type { CatalogItem } from "@/services/itemMasterService";

const TRACKING_TONE: Record<CatalogItem["item_tracking_type"], Tone> = { simple: "soft", advanced: "caution", hybrid: "indigo" };

type CatalogItemCardProps = { item: CatalogItem; selected: boolean; onSelect: () => void };

/** One catalog card: name, Active + tracking badges, SKU, HSN, category path, price, barcode and stock in WH. */
export function CatalogItemCard({ item, selected, onSelect }: CatalogItemCardProps) {
  const price = item.item_default_sales_rate ?? item.item_default_mrp;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "flex w-full flex-col gap-1.5 rounded-lg border p-3 text-left transition-colors",
        selected ? "border-primary bg-muted/60 ring-1 ring-primary" : "border-border bg-white hover:border-primary/50",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="line-clamp-2 text-xs leading-4 font-semibold text-foreground">{item.item_name}</span>
        <span className="flex shrink-0 gap-1">
          {selected && <Pill tone={item.is_active ? "mint" : "danger"}>{item.is_active ? ITEM_TEXT.active : ITEM_TEXT.inactive}</Pill>}
          <Pill tone={TRACKING_TONE[item.item_tracking_type]}>{ITEM_TEXT.trackingBadge[item.item_tracking_type]}</Pill>
        </span>
      </div>
      <div className="flex flex-wrap gap-x-2 text-3xs text-muted-foreground">
        {item.item_master_product_code && (
          <span>
            {ITEM_TEXT.sku}: <span className="font-semibold text-foreground">{item.item_master_product_code}</span>
          </span>
        )}
        {item.item_hsn && (
          <span>
            {ITEM_TEXT.hsn}: <span className="font-semibold text-foreground">{item.item_hsn}</span>
          </span>
        )}
      </div>
      {item.category_path && <span className="truncate text-3xs text-muted-foreground">{item.category_path}</span>}
      <div className="flex items-end justify-between gap-2">
        <span className="font-heading text-sm font-semibold text-foreground">{price ? formatAmount(price) : "—"}</span>
        <span className="flex flex-col items-end gap-0.5 text-3xs text-muted-foreground">
          {item.primary_barcode && (
            <span className="flex items-center gap-1">
              <Barcode aria-hidden className="size-3" />
              {item.primary_barcode}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Warehouse aria-hidden className="size-3" />
            {ITEM_TEXT.inStock(formatQty(Number.parseFloat(item.on_hand)), item.item_unit_name)}
          </span>
        </span>
      </div>
    </button>
  );
}

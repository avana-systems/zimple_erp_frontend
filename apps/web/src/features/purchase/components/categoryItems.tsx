"use client";

import { PURCHASE_TEXT } from "@zimple/shared";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import type { PurchaseItem } from "@/services/purchaseService";
import { usePurchaseItems } from "../hooks/usePurchaseItems";

/** Items of the chosen category, the supplier's catalog first; clicking one adds it to the grid. */
export function CategoryItems({ categoryId, onPick }: { categoryId: string; onPick: (item: PurchaseItem) => void }) {
  const items = usePurchaseItems({ categoryId });
  const list = items.data ?? [];

  if (list.length === 0) return <p className="text-2xs text-muted-foreground">{items.isFetching ? PURCHASE_TEXT.searching : PURCHASE_TEXT.noCategoryItems}</p>;
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
      {list.map((item) => {
        const rate = item.last_purchase?.item_child_purchase_rate ?? item.last_rate_any_supplier;
        return (
          <button
            key={item.item_master_id}
            type="button"
            disabled={!item.purchasable}
            onClick={() => onPick(item)}
            className="flex min-h-16 flex-col gap-1 rounded-lg border border-border bg-white p-2 text-left hover:bg-secondary disabled:opacity-50"
          >
            <span className="line-clamp-2 text-xs font-medium text-foreground">{item.item_name}</span>
            {rate && (
              <span className="mt-auto text-3xs font-semibold text-primary-strong">
                {PURCHASE_TEXT.lastRate} {formatAmount(rate)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

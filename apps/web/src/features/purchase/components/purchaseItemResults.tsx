import { PURCHASE_TEXT } from "@zimple/shared";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { formatQty } from "@/features/pos/lib/formatQty";
import type { PurchaseItem } from "@/services/purchaseService";

type PurchaseItemResultsProps = { results: PurchaseItem[]; loading: boolean; onPick: (item: PurchaseItem) => void };

/** Dropdown under the item search: name, HSN, last purchase rate and stock on hand. */
export function PurchaseItemResults({ results, loading, onPick }: PurchaseItemResultsProps) {
  return (
    <ul role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-lg border border-border bg-white py-1 shadow-lg">
      {results.length === 0 && <li className="px-3 py-2 text-2xs text-muted-foreground">{loading ? PURCHASE_TEXT.searching : PURCHASE_TEXT.noItems}</li>}
      {results.map((item) => {
        const lastRate = item.last_purchase?.item_child_purchase_rate ?? item.last_rate_any_supplier;
        return (
          <li key={item.item_master_id} role="option" aria-selected={false}>
            <button
              type="button"
              disabled={!item.purchasable}
              onClick={() => onPick(item)}
              className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary disabled:opacity-50"
            >
              <span className="truncate text-xs font-semibold text-foreground">{item.item_name}</span>
              <span className="text-3xs text-muted-foreground">
                {[item.item_brand_name, item.item_hsn && PURCHASE_TEXT.hsn(item.item_hsn), lastRate && `${PURCHASE_TEXT.lastRate} ${formatAmount(lastRate)}`]
                  .filter(Boolean)
                  .join(" · ")}
                {" · "}
                {formatQty(Number.parseFloat(item.stock_qty) || 0)} {PURCHASE_TEXT.inStock}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

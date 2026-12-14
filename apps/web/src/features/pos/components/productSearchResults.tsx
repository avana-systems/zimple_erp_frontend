import { POS_TEXT } from "@zimple/shared";
import type { ProductSearchResult } from "@/services/posService";
import { formatAmount } from "../lib/formatAmount";
import { formatQty } from "../lib/formatQty";

type ProductSearchResultsProps = { results: ProductSearchResult[]; loading: boolean; onPick: (result: ProductSearchResult) => void };

/** Dropdown under the item search: name, code, stock at this location and price. */
export function ProductSearchResults({ results, loading, onPick }: ProductSearchResultsProps) {
  return (
    <ul role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-lg border border-border bg-white py-1 shadow-lg">
      {results.length === 0 && <li className="px-3 py-2 text-2xs text-muted-foreground">{loading ? POS_TEXT.searching : POS_TEXT.noResults}</li>}
      {results.map((result) => (
        <li key={result.item_master_id} role="option" aria-selected={false}>
          <button type="button" onClick={() => onPick(result)} className="flex w-full items-start justify-between gap-2 px-3 py-2 text-left hover:bg-secondary">
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-foreground">{result.item_name}</span>
              <span className="block truncate text-3xs text-muted-foreground">
                {[result.item_barcode ?? result.item_master_product_code, `${formatQty(Number.parseFloat(result.on_hand))} ${POS_TEXT.inStock}`].filter(Boolean).join(" · ")}
              </span>
            </span>
            <span className="shrink-0 text-xs font-semibold text-primary-strong">
              {formatAmount(result.lots?.[0]?.item_child_sales_rate ?? result.item_default_sales_rate)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

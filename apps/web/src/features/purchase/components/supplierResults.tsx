import { PURCHASE_TEXT } from "@zimple/shared";

export type SupplierOption = { id: string; name: string; detail: string };
type SupplierResultsProps = { title?: string; options: SupplierOption[]; loading: boolean; onPick: (id: string) => void };

/** Dropdown under the supplier search: matches, or the frequent suppliers before anything is typed. */
export function SupplierResults({ title, options, loading, onPick }: SupplierResultsProps) {
  return (
    <ul role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-y-auto rounded-lg border border-border bg-white py-1 shadow-lg">
      {title && <li className="px-3 py-1 text-3xs font-semibold text-muted-foreground uppercase">{title}</li>}
      {options.length === 0 && <li className="px-3 py-2 text-2xs text-muted-foreground">{loading ? PURCHASE_TEXT.searching : PURCHASE_TEXT.noSuppliers}</li>}
      {options.map((option) => (
        <li key={option.id} role="option" aria-selected={false}>
          {/* mousedown keeps focus in the search box, so the list doesn't close before the click lands */}
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => onPick(option.id)} className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary">
            <span className="truncate text-xs font-semibold text-foreground">{option.name}</span>
            {option.detail && <span className="truncate text-3xs text-muted-foreground">{option.detail}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

import { POS_TEXT } from "@zimple/shared";
import type { Customer } from "@/services/customerService";

type CustomerSearchResultsProps = { results: Customer[]; loading: boolean; onPick: (customer: Customer) => void };

/** Dropdown under the customer search: name and mobile number. */
export function CustomerSearchResults({ results, loading, onPick }: CustomerSearchResultsProps) {
  return (
    <ul role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-lg border border-border bg-white py-1 shadow-lg">
      {results.length === 0 && <li className="px-3 py-2 text-2xs text-muted-foreground">{loading ? POS_TEXT.searching : POS_TEXT.noCustomers}</li>}
      {results.map((customer) => (
        <li key={customer.id} role="option" aria-selected={false}>
          <button type="button" onClick={() => onPick(customer)} className="flex w-full flex-col px-3 py-2 text-left hover:bg-secondary">
            <span className="truncate text-xs font-semibold text-foreground">{customer.customer_name}</span>
            {customer.customer_phone && <span className="text-3xs text-muted-foreground">{customer.customer_phone}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

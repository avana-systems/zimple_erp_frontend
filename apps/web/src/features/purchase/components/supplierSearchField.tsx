"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { POS_SEARCH_DEBOUNCE_MS, POS_SEARCH_MIN_CHARS, PURCHASE_TEXT } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { PosKbd } from "@/features/pos/components/posKbd";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useFrequentSuppliers } from "../hooks/useFrequentSuppliers";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { useSupplierSearch } from "../hooks/useSupplierSearch";
import { PURCHASE_ELEMENT_IDS } from "../lib/purchaseElementIds";
import { SupplierResults, type SupplierOption } from "./supplierResults";

/** "Search Supplier by Name, GSTIN…" (F3). Focused and empty, it lists the frequent suppliers. */
export function SupplierSearchField() {
  const { dispatch } = usePurchaseBill();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const searching = query.trim().length >= POS_SEARCH_MIN_CHARS;
  const search = useSupplierSearch(useDebouncedValue(query, POS_SEARCH_DEBOUNCE_MS));
  const frequent = useFrequentSuppliers(focused);

  const options: SupplierOption[] = searching
    ? (search.data ?? []).map((s) => ({ id: s.id, name: s.acc_name, detail: [s.acc_gstin, s.acc_mob, s.acc_city].filter(Boolean).join(" · ") }))
    : (frequent.data ?? []).map((s) => ({ id: s.account_master_id, name: s.acc_name, detail: [s.vendor_code, s.acc_gstin, s.acc_city].filter(Boolean).join(" · ") }));

  return (
    <div className="relative">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
      <PosInput
        id={PURCHASE_ELEMENT_IDS.supplierSearch}
        type="search"
        autoComplete="off"
        aria-label={PURCHASE_TEXT.supplierSearchPlaceholder}
        placeholder={PURCHASE_TEXT.supplierSearchPlaceholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          // Esc clears the search instead of clearing the table.
          if (e.key !== "Escape") return;
          e.stopPropagation();
          setQuery("");
        }}
        className="h-10 pr-10 pl-8"
      />
      <PosKbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">F3</PosKbd>
      {focused && (searching || options.length > 0) && (
        <SupplierResults
          title={searching ? undefined : PURCHASE_TEXT.frequentSuppliers}
          options={options}
          loading={searching ? search.isFetching : frequent.isFetching}
          onPick={(id) => {
            dispatch({ type: "setSupplier", supplierId: id });
            setQuery("");
          }}
        />
      )}
    </div>
  );
}

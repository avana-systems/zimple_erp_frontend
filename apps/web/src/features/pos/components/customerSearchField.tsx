"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { POS_SEARCH_DEBOUNCE_MS, POS_SEARCH_MIN_CHARS, POS_TEXT } from "@zimple/shared";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useCustomerSearch } from "../hooks/useCustomerSearch";
import { usePosBill } from "../hooks/usePosBill";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import { toBillCustomer } from "../lib/toBillCustomer";
import { CustomerSearchResults } from "./customerSearchResults";
import { PosFieldLabel } from "./posFieldLabel";
import { PosInput } from "./posInput";
import { PosKbd } from "./posKbd";

/** "Search Customer by Mobile / Name" (F3); picking a result puts the customer on the bill. */
export function CustomerSearchField() {
  const { dispatch } = usePosBill();
  const [query, setQuery] = useState("");
  const search = useCustomerSearch(useDebouncedValue(query, POS_SEARCH_DEBOUNCE_MS));

  return (
    <div className="flex flex-col gap-1">
      <PosFieldLabel htmlFor={POS_ELEMENT_IDS.customerSearch}>{POS_TEXT.mobileLabel}</PosFieldLabel>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <PosInput
          id={POS_ELEMENT_IDS.customerSearch}
          type="search"
          autoComplete="off"
          placeholder={POS_TEXT.customerSearchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            // Esc clears the search instead of voiding the bill.
            if (e.key !== "Escape") return;
            e.stopPropagation();
            setQuery("");
          }}
          className="pr-9 pl-8"
        />
        <PosKbd className="absolute top-1/2 right-2 -translate-y-1/2">F3</PosKbd>
        {query.trim().length >= POS_SEARCH_MIN_CHARS && (
          <CustomerSearchResults
            results={search.data ?? []}
            loading={search.isFetching}
            onPick={(customer) => {
              dispatch({ type: "setCustomer", customer: toBillCustomer(customer) });
              setQuery("");
            }}
          />
        )}
      </div>
    </div>
  );
}

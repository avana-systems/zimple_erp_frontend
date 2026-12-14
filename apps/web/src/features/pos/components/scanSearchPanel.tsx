"use client";

import { useState } from "react";
import { ScanBarcode, ScanLine, Search } from "lucide-react";
import { POS_SEARCH_DEBOUNCE_MS, POS_SEARCH_MIN_CHARS, POS_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import type { Bill } from "@/services/salesService";
import { useAddToCart } from "../hooks/useAddToCart";
import { useProductSearch } from "../hooks/useProductSearch";
import { useScanProduct } from "../hooks/useScanProduct";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import { toSearchSource } from "../lib/toSearchSource";
import { CartNotice } from "./cartNotice";
import { PosInput } from "./posInput";
import { PosKbd } from "./posKbd";
import { ProductSearchResults } from "./productSearchResults";
import { PosPanelTitle } from "./posPanelTitle";

/** Barcode/SKU box (Enter adds the item), an item search (Alt+S) with a results dropdown, and the status notice. */
export function ScanSearchPanel({ actionError, saved }: { actionError: string | null; saved: Bill | null }) {
  const [code, setCode] = useState("");
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, POS_SEARCH_DEBOUNCE_MS);
  const search = useProductSearch(debouncedQuery);
  const { scan, error: scanError } = useScanProduct();
  const { add, error: addError } = useAddToCart();
  const showResults = query.trim().length >= POS_SEARCH_MIN_CHARS;

  return (
    <>
      <Panel className="flex flex-col gap-2.5 p-3">
        <PosPanelTitle
          icon={<ScanLine className="size-4" />}
          title={POS_TEXT.scanSearch}
          aside={
            <span className="flex items-center gap-1 text-3xs font-semibold text-success">
              <span aria-hidden className="size-1.5 rounded-full bg-success" />
              {POS_TEXT.scannerReady}
            </span>
          }
        />
        <form
          className="relative"
          onSubmit={(e) => {
            e.preventDefault();
            void scan(code);
            setCode("");
          }}
        >
          <PosInput
            id={POS_ELEMENT_IDS.scan}
            autoFocus
            autoComplete="off"
            aria-label={POS_TEXT.scanPlaceholder}
            placeholder={POS_TEXT.scanPlaceholder}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="h-10 border-2 border-primary pr-9"
          />
          <ScanBarcode aria-hidden className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-primary" />
        </form>
        <div className="relative">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <PosInput
            id={POS_ELEMENT_IDS.search}
            type="search"
            autoComplete="off"
            aria-label={POS_TEXT.searchPlaceholder}
            placeholder={POS_TEXT.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              // Esc clears the search instead of voiding the bill.
              if (e.key !== "Escape") return;
              e.stopPropagation();
              setQuery("");
            }}
            className="pr-12 pl-8"
          />
          <PosKbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">ALT+S</PosKbd>
          {showResults && (
            <ProductSearchResults
              results={search.data ?? []}
              loading={search.isFetching}
              onPick={(result) => {
                void add(toSearchSource(result));
                setQuery("");
              }}
            />
          )}
        </div>
      </Panel>
      <CartNotice error={scanError ?? addError ?? actionError} saved={saved} />
    </>
  );
}

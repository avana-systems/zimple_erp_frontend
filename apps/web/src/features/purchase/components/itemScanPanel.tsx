"use client";

import { useState } from "react";
import { ScanBarcode, Search } from "lucide-react";
import { POS_SEARCH_DEBOUNCE_MS, POS_SEARCH_MIN_CHARS, PURCHASE_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { PosInput } from "@/features/pos/components/posInput";
import { PosKbd } from "@/features/pos/components/posKbd";
import { PosPanelTitle } from "@/features/pos/components/posPanelTitle";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useAddPurchaseItem } from "../hooks/useAddPurchaseItem";
import { usePurchaseItems } from "../hooks/usePurchaseItems";
import { PURCHASE_ELEMENT_IDS } from "../lib/purchaseElementIds";
import { PurchaseItemResults } from "./purchaseItemResults";
import { PurchaseNotice } from "./purchaseNotice";

/** Scan Barcode / EAN / SKU (F2, Enter adds the item), item search (Alt+S) with a results dropdown, and the status line. */
export function ItemScanPanel({ actionError, postedNo }: { actionError: string | null; postedNo: string | null }) {
  const [code, setCode] = useState("");
  const [query, setQuery] = useState("");
  const search = usePurchaseItems({ search: useDebouncedValue(query, POS_SEARCH_DEBOUNCE_MS) });
  const { scan, add, error } = useAddPurchaseItem();

  return (
    <Panel className="flex flex-col gap-2.5 p-3">
      <PosPanelTitle
        title={PURCHASE_TEXT.scanSearch}
        aside={
          <span className="flex items-center gap-1 text-3xs font-semibold text-success">
            <span aria-hidden className="size-1.5 rounded-full bg-success" />
            {PURCHASE_TEXT.scannerReady}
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
        <ScanBarcode aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary" />
        <PosInput
          id={PURCHASE_ELEMENT_IDS.scan}
          autoFocus
          autoComplete="off"
          aria-label={PURCHASE_TEXT.scanPlaceholder}
          placeholder={PURCHASE_TEXT.scanPlaceholder}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="h-10 pr-10 pl-9"
        />
        <PosKbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">F2</PosKbd>
      </form>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <PosInput
          id={PURCHASE_ELEMENT_IDS.search}
          type="search"
          autoComplete="off"
          aria-label={PURCHASE_TEXT.searchPlaceholder}
          placeholder={PURCHASE_TEXT.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            // Esc clears the search instead of clearing the table.
            if (e.key !== "Escape") return;
            e.stopPropagation();
            setQuery("");
          }}
          className="h-10 pr-12 pl-8"
        />
        <PosKbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">ALT+S</PosKbd>
        {query.trim().length >= POS_SEARCH_MIN_CHARS && (
          <PurchaseItemResults
            results={search.data ?? []}
            loading={search.isFetching}
            onPick={(item) => {
              add(item);
              setQuery("");
            }}
          />
        )}
      </div>
      <PurchaseNotice error={error ?? actionError} postedNo={postedNo} />
    </Panel>
  );
}

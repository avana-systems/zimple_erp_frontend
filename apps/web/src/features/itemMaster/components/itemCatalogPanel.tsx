"use client";

import { useState } from "react";
import { PackageSearch, Plus, ScanBarcode, Search } from "lucide-react";
import { ITEM_TEXT, POS_SEARCH_DEBOUNCE_MS } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Skeleton } from "@/components/layout/skeleton";
import { PosInput } from "@/features/pos/components/posInput";
import { PosKbd } from "@/features/pos/components/posKbd";
import { PosPanelTitle } from "@/features/pos/components/posPanelTitle";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { toApiError } from "@/services/toApiError";
import { useCatalogSummary } from "../hooks/useCatalogSummary";
import { useItemCatalog } from "../hooks/useItemCatalog";
import { ITEM_ELEMENT_IDS } from "../lib/itemElementIds";
import { CatalogCategoryChips } from "./catalogCategoryChips";
import { CatalogItemCard } from "./catalogItemCard";

type ItemCatalogPanelProps = { selectedId: string | null; onSelect: (id: string) => void; onNew: () => void };

/** Left "Item Catalog" panel: in-stock count, New SKU, search [F2], category chips and the item cards. */
export function ItemCatalogPanel({ selectedId, onSelect, onNew }: ItemCatalogPanelProps) {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const summary = useCatalogSummary();
  const catalog = useItemCatalog(useDebouncedValue(search, POS_SEARCH_DEBOUNCE_MS), categoryId);
  const items = catalog.data?.data ?? [];
  const inStock = summary.data ? summary.data.active_skus_in_stock.toLocaleString("en-IN") : "…";

  return (
    <Panel className="flex flex-col gap-3 p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)]">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <PosPanelTitle icon={<PackageSearch className="size-4" />} title={ITEM_TEXT.catalog} />
          <span className="text-3xs text-muted-foreground">{ITEM_TEXT.activeInStock(inStock)}</span>
        </div>
        <button
          type="button"
          onClick={onNew}
          className="flex shrink-0 items-center gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong"
        >
          <Plus aria-hidden className="size-3.5" />
          {ITEM_TEXT.newSku}
          <PosKbd className="bg-white/20 text-white">Ins</PosKbd>
        </button>
      </div>

      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <PosInput
          id={ITEM_ELEMENT_IDS.catalogSearch}
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={ITEM_TEXT.catalogSearch}
          aria-label={ITEM_TEXT.catalogSearch}
          className="pl-8"
        />
      </div>

      <CatalogCategoryChips categories={summary.data?.categories ?? []} selectedId={categoryId} onSelect={setCategoryId} />

      <div className="-mr-2 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-2" aria-busy={catalog.isFetching}>
        {catalog.isPending && [0, 1, 2].map((n) => <Skeleton key={n} className="h-28 rounded-lg" />)}
        {catalog.error && <p className="text-2xs text-destructive">{toApiError(catalog.error).message}</p>}
        {catalog.isSuccess && items.length === 0 && <p className="py-6 text-center text-2xs text-muted-foreground">{ITEM_TEXT.noItems}</p>}
        {items.map((item) => (
          <CatalogItemCard key={item.id} item={item} selected={item.id === selectedId} onSelect={() => onSelect(item.id)} />
        ))}
      </div>

      <p className="flex items-center gap-1.5 border-t border-muted pt-2 text-3xs font-medium text-success">
        <ScanBarcode aria-hidden className="size-3.5" />
        {ITEM_TEXT.scannerReady}
      </p>
    </Panel>
  );
}

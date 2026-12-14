"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { POS_SEARCH_DEBOUNCE_MS } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import type { CatalogItem } from "@/services/itemMasterService";
import { useItemCatalog } from "../hooks/useItemCatalog";

type ItemPickerProps = {
  id: string;
  placeholder: string;
  /** Items that can't be picked (the item itself, components already added). */
  excludeIds: string[];
  /** Only stock items (no bundles), for bundle components. */
  stockOnly?: boolean;
  onPick: (item: CatalogItem) => void;
};

/** Search box over the catalog with a drop-down of matches. */
export function ItemPicker({ id, placeholder, excludeIds, stockOnly, onPick }: ItemPickerProps) {
  const [search, setSearch] = useState("");
  const term = useDebouncedValue(search.trim(), POS_SEARCH_DEBOUNCE_MS);
  const catalog = useItemCatalog(term, "");
  const matches = term
    ? (catalog.data?.data ?? []).filter((item) => !excludeIds.includes(item.id) && (!stockOnly || item.item_tracking_type !== "hybrid")).slice(0, 8)
    : [];

  return (
    <div className="relative">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
      <PosInput id={id} type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={placeholder} className="pl-8" autoComplete="off" />
      {matches.length > 0 && (
        <ul role="listbox" className="absolute top-full z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-border bg-white py-1 shadow-lg">
          {matches.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  onPick(item);
                  setSearch("");
                }}
                className="flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-2xs hover:bg-muted"
              >
                <span className="truncate font-medium text-foreground">{item.item_name}</span>
                <span className="shrink-0 text-muted-foreground">{item.item_master_product_code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

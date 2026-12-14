"use client";

import { useState } from "react";
import { Apple } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { cn } from "@/lib/utils/cn";
import { useAddToCart } from "../hooks/useAddToCart";
import { useCategoryItems } from "../hooks/useCategoryItems";
import { useItemCategories } from "../hooks/useItemCategories";
import { useItemReferenceData } from "../hooks/useItemReferenceData";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import { FastPickTile } from "./fastPickTile";
import { PosPanelTitle } from "./posPanelTitle";

/** Category tabs with tiles for loose and non-barcode items; a tap adds one unit to the cart. */
export function FastPickPanel() {
  const categories = useItemCategories().data ?? [];
  const [picked, setPicked] = useState<string | null>(null);
  const categoryId = picked ?? categories[0]?.id ?? null;
  const items = useCategoryItems(categoryId);
  const { units } = useItemReferenceData();
  const { add } = useAddToCart();

  return (
    <Panel id={POS_ELEMENT_IDS.fastPick} className="flex flex-col gap-3 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <PosPanelTitle icon={<Apple className="size-4" />} title={POS_TEXT.fastPick} />
          <span className="text-3xs text-muted-foreground">{POS_TEXT.fastPickHint}</span>
        </div>
        <div role="tablist" className="flex flex-wrap gap-1">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={category.id === categoryId}
              onClick={() => setPicked(category.id)}
              className={cn(
                "rounded-md px-2 py-0.5 text-3xs font-semibold",
                category.id === categoryId ? "bg-muted text-primary-strong" : "text-muted-foreground hover:bg-secondary",
              )}
            >
              {category.item_category_name}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {items.data?.map((item) => (
          <FastPickTile
            key={item.id}
            item={item}
            unit={units.find((u) => u.id === item.item_unit_id)?.item_unit_name ?? null}
            onPick={() => void add({ itemId: item.id, qty: 1, code: item.item_master_product_code })}
          />
        ))}
        {(categories.length === 0 || items.data?.length === 0) && <p className="col-span-full text-2xs text-muted-foreground">{POS_TEXT.noCategoryItems}</p>}
      </div>
    </Panel>
  );
}

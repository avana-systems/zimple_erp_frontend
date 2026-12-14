"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { PosPanelTitle } from "@/features/pos/components/posPanelTitle";
import { useAddPurchaseItem } from "../hooks/useAddPurchaseItem";
import { usePurchaseCategories } from "../hooks/usePurchaseCategories";
import { CategoryItems } from "./categoryItems";
import { CategoryTile } from "./categoryTile";

/** "Rapid Inward Templates & FMCG Categories": category chips; clicking one lists its items to add. */
export function CategoryPanel() {
  const categories = usePurchaseCategories().data ?? [];
  const { add } = useAddPurchaseItem();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Panel className="flex flex-col gap-3 p-3">
      <PosPanelTitle
        icon={<Zap className="size-4" />}
        title={PURCHASE_TEXT.categories}
        aside={<span className="text-2xs text-muted-foreground">{PURCHASE_TEXT.categoriesHint}</span>}
      />
      {categories.length === 0 ? (
        <p className="text-2xs text-muted-foreground">{PURCHASE_TEXT.noCategories}</p>
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {categories.map((category) => (
            <CategoryTile
              key={category.item_category_id}
              category={category}
              selected={selected === category.item_category_id}
              onClick={() => setSelected((id) => (id === category.item_category_id ? null : category.item_category_id))}
            />
          ))}
        </div>
      )}
      {selected && <CategoryItems categoryId={selected} onPick={add} />}
    </Panel>
  );
}

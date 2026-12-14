"use client";

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";
import { useItemEditor } from "../hooks/useItemEditor";

/** Breadcrumb "Inventory Management › Item Master Catalog › Create & Edit Item" with the SKU pill; hotkeys on the right. */
export function ItemSessionBar({ hotkeys }: { hotkeys: ReactNode }) {
  const sku = useItemEditor().state.form.item_master_product_code;
  return (
    <Panel className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-medium text-muted-foreground">
        {ITEM_TEXT.breadcrumbModule}
        <ChevronRight aria-hidden className="size-3" />
        {ITEM_TEXT.breadcrumbCatalog}
        <ChevronRight aria-hidden className="size-3" />
        <span className="font-semibold text-foreground">{ITEM_TEXT.breadcrumbPage}</span>
        {sku && (
          <Pill tone="indigo" className="ml-1">
            {ITEM_TEXT.sku}: {sku}
          </Pill>
        )}
      </nav>
      {hotkeys}
    </Panel>
  );
}

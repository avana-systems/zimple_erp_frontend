"use client";

import { Trash2 } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";
import { ItemPicker } from "./itemPicker";

/** Hybrid item: the stock items packed in one bundle and how many of each. */
export function BundleComponentsEditor() {
  const { state, dispatch } = useItemEditor();
  const rows = state.form.bundle;
  const exclude = [...rows.map((row) => row.item_master_id), ...(state.selectedId ? [state.selectedId] : [])];

  return (
    <LabeledField htmlFor="bundleComponentSearch" label={ITEM_TEXT.bundleComponents} required hint={ITEM_TEXT.bundleHint}>
      <div className="flex flex-col gap-2 rounded-lg border border-dashed border-border p-3">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate text-xs font-medium text-foreground">{row.item_name}</span>
            <PosInput
              aria-label={`${ITEM_TEXT.componentQty}: ${row.item_name}`}
              inputMode="decimal"
              value={row.qty}
              onChange={(e) => dispatch({ type: "updateBundle", key: row.key, qty: e.target.value })}
              className="w-20 text-right"
            />
            <button
              type="button"
              aria-label={ITEM_TEXT.removeComponent}
              onClick={() => dispatch({ type: "removeBundle", key: row.key })}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-danger-soft hover:text-destructive"
            >
              <Trash2 aria-hidden className="size-3.5" />
            </button>
          </div>
        ))}
        <ItemPicker
          id="bundleComponentSearch"
          placeholder={ITEM_TEXT.componentSearch}
          excludeIds={exclude}
          stockOnly
          onPick={(item) => dispatch({ type: "addBundle", row: { item_master_id: item.id, item_name: item.item_name, qty: "1" } })}
        />
      </div>
    </LabeledField>
  );
}

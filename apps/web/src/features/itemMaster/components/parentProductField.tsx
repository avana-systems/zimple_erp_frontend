"use client";

import { X } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";
import { ItemPicker } from "./itemPicker";

/** "Item Master Parent Product": the umbrella item this one is a size / flavour variant of. */
export function ParentProductField() {
  const { state, dispatch } = useItemEditor();
  const { parent_item_master_id: parentId, parent_item_name: parentName } = state.form;

  return (
    <LabeledField
      htmlFor="parentProduct"
      label={ITEM_TEXT.parentProduct}
      aside={<span className="text-3xs text-muted-foreground">{ITEM_TEXT.optional}</span>}
      hint={ITEM_TEXT.parentHint}
    >
      {parentId ? (
        <div className="flex h-9 items-center justify-between gap-2 rounded-lg border border-border bg-secondary px-3 text-xs">
          <span className="truncate font-medium text-foreground">{parentName}</span>
          <button
            type="button"
            aria-label={ITEM_TEXT.removeParent}
            onClick={() => dispatch({ type: "patch", patch: { parent_item_master_id: "", parent_item_name: "" } })}
            className="rounded p-0.5 text-muted-foreground hover:text-destructive"
          >
            <X aria-hidden className="size-3.5" />
          </button>
        </div>
      ) : (
        <ItemPicker
          id="parentProduct"
          placeholder={ITEM_TEXT.parentPlaceholder}
          excludeIds={state.selectedId ? [state.selectedId] : []}
          onPick={(item) => dispatch({ type: "patch", patch: { parent_item_master_id: item.id, parent_item_name: item.item_name } })}
        />
      )}
    </LabeledField>
  );
}

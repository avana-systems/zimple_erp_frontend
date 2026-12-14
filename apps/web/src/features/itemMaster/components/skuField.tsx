"use client";

import { Wand2 } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { toApiError } from "@/services/toApiError";
import { useItemEditor } from "../hooks/useItemEditor";
import { useSkuSuggestion } from "../hooks/useSkuSuggestion";
import { LabeledField } from "@/components/form/labeledField";

/** Item SKU Code with "Auto": the next free SKU from the name and category; left blank, the backend generates one. */
export function SkuField() {
  const { state, dispatch } = useItemEditor();
  const suggestion = useSkuSuggestion();
  const { item_name: name, item_category_id: categoryId } = state.form;

  const onAuto = () =>
    suggestion.mutate(
      { itemName: name.trim(), categoryId },
      { onSuccess: (result) => dispatch({ type: "patch", patch: { item_master_product_code: result.item_master_product_code } }) },
    );

  return (
    <LabeledField
      htmlFor="itemSku"
      label={ITEM_TEXT.skuCode}
      required
      hint={suggestion.error ? <span className="text-destructive">{toApiError(suggestion.error).message}</span> : ITEM_TEXT.skuHint}
    >
      <div className="flex gap-1.5">
        <PosInput
          id="itemSku"
          value={state.form.item_master_product_code}
          onChange={(e) => dispatch({ type: "patch", patch: { item_master_product_code: e.target.value.toUpperCase() } })}
          className="font-mono uppercase"
          maxLength={40}
        />
        <button
          type="button"
          disabled={!name.trim() || suggestion.isPending}
          onClick={onAuto}
          className="flex shrink-0 items-center gap-1 rounded-lg bg-muted px-2.5 text-2xs font-semibold text-primary-strong hover:bg-primary hover:text-white disabled:opacity-50"
        >
          <Wand2 aria-hidden className="size-3.5" />
          {ITEM_TEXT.auto}
        </button>
      </div>
    </LabeledField>
  );
}

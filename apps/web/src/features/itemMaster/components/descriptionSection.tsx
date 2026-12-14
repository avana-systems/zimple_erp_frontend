"use client";

import { FileText } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Pill } from "@/components/layout/pill";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";
import { FormSection } from "@/components/form/formSection";
import { FormTextarea } from "@/components/form/formTextarea";

/** 05. Marketing description and the ingredients & preservatives printed on the pack. */
export function DescriptionSection() {
  const { state, dispatch } = useItemEditor();
  return (
    <FormSection
      number="05"
      icon={<FileText className="size-4" />}
      title={ITEM_TEXT.descriptionTitle}
      hint={ITEM_TEXT.descriptionHint}
      badge={{ label: ITEM_TEXT.descriptionBadge, tone: "soft" }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <LabeledField htmlFor="itemDesc" label={ITEM_TEXT.marketingDesc} aside={<Pill tone="indigo">{ITEM_TEXT.marketingTag}</Pill>}>
          <FormTextarea
            id="itemDesc"
            rows={5}
            maxLength={5000}
            value={state.form.item_desc}
            onChange={(e) => dispatch({ type: "patch", patch: { item_desc: e.target.value } })}
          />
        </LabeledField>
        <LabeledField htmlFor="itemIngredients" label={ITEM_TEXT.ingredients} aside={<Pill tone="caution">{ITEM_TEXT.ingredientsTag}</Pill>}>
          <FormTextarea
            id="itemIngredients"
            rows={5}
            maxLength={4000}
            value={state.form.item_ingredients_text}
            onChange={(e) => dispatch({ type: "patch", patch: { item_ingredients_text: e.target.value } })}
          />
        </LabeledField>
      </div>
    </FormSection>
  );
}

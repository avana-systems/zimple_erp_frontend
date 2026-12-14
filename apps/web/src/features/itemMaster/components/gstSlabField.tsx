"use client";

import { ITEM_TEXT } from "@zimple/shared";
import { useItemReferenceData } from "@/features/pos/hooks/useItemReferenceData";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";
import { FormSelect } from "@/components/form/formSelect";

/** GST Tax Slab with the CGST / SGST / IGST split, and the Tax Exempt box (which needs a 0% slab). */
export function GstSlabField() {
  const { state, dispatch } = useItemEditor();
  const { taxes } = useItemReferenceData();
  const options = taxes.map((tax) => ({ value: tax.id, label: ITEM_TEXT.gstSlabLabel(tax.item_tax_name, Number.parseFloat(tax.item_tax_rate)) }));
  const slab = taxes.find((tax) => tax.id === state.form.item_tax_master_id);
  const exemptClash = state.form.tax_exempt && !!slab && Number.parseFloat(slab.item_tax_rate) !== 0;

  return (
    <LabeledField
      htmlFor="itemGstSlab"
      label={ITEM_TEXT.gstSlab}
      required
      aside={
        <label className="flex items-center gap-1.5 text-3xs font-semibold text-foreground">
          <input
            type="checkbox"
            checked={state.form.tax_exempt}
            onChange={(e) => dispatch({ type: "patch", patch: { tax_exempt: e.target.checked } })}
            className="accent-primary"
          />
          {ITEM_TEXT.taxExempt}
        </label>
      }
      hint={exemptClash ? <span className="text-destructive">{ITEM_TEXT.exemptNeedsZero}</span> : ITEM_TEXT.gstSlabHint}
    >
      <FormSelect
        id="itemGstSlab"
        options={options}
        placeholder={ITEM_TEXT.gstSlabPlaceholder}
        value={state.form.item_tax_master_id}
        aria-invalid={exemptClash}
        onChange={(e) => dispatch({ type: "patch", patch: { item_tax_master_id: e.target.value } })}
      />
    </LabeledField>
  );
}

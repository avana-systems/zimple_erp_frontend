"use client";

import { Boxes } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { useItemReferenceData } from "@/features/pos/hooks/useItemReferenceData";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";
import { FormSection } from "@/components/form/formSection";
import { FormSelect } from "@/components/form/formSelect";
import { QuantityUnitInput } from "./quantityUnitInput";

/** 02. Primary UOM (with its GST UQC), item size / volume and case / shipper pack size. */
export function PackagingSection() {
  const { state, dispatch } = useItemEditor();
  const { units } = useItemReferenceData();
  const form = state.form;
  const unitOptions = units.map((unit) => ({ value: unit.id, label: unit.item_unit_uqc_code ? `${unit.item_unit_name} (${unit.item_unit_uqc_code})` : unit.item_unit_name }));
  const shortUnits = units.map((unit) => ({ value: unit.id, label: unit.item_unit_uqc_code ?? unit.item_unit_name }));

  return (
    <FormSection
      number="02"
      icon={<Boxes className="size-4" />}
      title={ITEM_TEXT.packagingTitle}
      hint={ITEM_TEXT.packagingHint}
      badge={{ label: ITEM_TEXT.packagingBadge, tone: "indigo" }}
    >
      <div className="grid gap-4 md:grid-cols-3">
        <LabeledField htmlFor="itemUnit" label={ITEM_TEXT.primaryUnit} required hint={ITEM_TEXT.primaryUnitHint}>
          <FormSelect
            id="itemUnit"
            options={unitOptions}
            placeholder={ITEM_TEXT.selectUnit}
            value={form.item_unit_id}
            onChange={(e) => dispatch({ type: "patch", patch: { item_unit_id: e.target.value } })}
          />
        </LabeledField>
        <LabeledField htmlFor="itemSize" label={ITEM_TEXT.itemSize} hint={ITEM_TEXT.itemSizeHint}>
          <QuantityUnitInput
            id="itemSize"
            qty={form.item_size}
            unitId={form.item_size_unit_id}
            units={shortUnits}
            onQty={(item_size) => dispatch({ type: "patch", patch: { item_size } })}
            onUnit={(item_size_unit_id) => dispatch({ type: "patch", patch: { item_size_unit_id } })}
          />
        </LabeledField>
        <LabeledField htmlFor="itemCaseSize" label={ITEM_TEXT.caseSize} hint={ITEM_TEXT.caseSizeHint}>
          <QuantityUnitInput
            id="itemCaseSize"
            qty={form.item_case_size}
            unitId={form.item_case_unit_id}
            units={shortUnits}
            onQty={(item_case_size) => dispatch({ type: "patch", patch: { item_case_size } })}
            onUnit={(item_case_unit_id) => dispatch({ type: "patch", patch: { item_case_unit_id } })}
          />
        </LabeledField>
      </div>
    </FormSection>
  );
}

"use client";

import { IdCard } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { useItemEditor } from "../hooks/useItemEditor";
import { ITEM_ELEMENT_IDS } from "../lib/itemElementIds";
import { BarcodeField } from "./barcodeField";
import { BundleComponentsEditor } from "./bundleComponentsEditor";
import { LabeledField } from "@/components/form/labeledField";
import { FormSection } from "@/components/form/formSection";
import { GstSlabField } from "./gstSlabField";
import { HsnField } from "./hsnField";
import { ParentProductField } from "./parentProductField";
import { SkuField } from "./skuField";
import { TrackingTypePicker } from "./trackingTypePicker";

/** 01. Name, SKU, print name, alias, barcode, tracking type, parent product, HSN and GST slab. */
export function BasicInfoSection() {
  const { state, dispatch } = useItemEditor();
  const form = state.form;

  return (
    <FormSection
      number="01"
      icon={<IdCard className="size-4" />}
      title={ITEM_TEXT.basicTitle}
      hint={ITEM_TEXT.basicHint}
      badge={{ label: ITEM_TEXT.basicBadge, tone: "danger" }}
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <LabeledField htmlFor={ITEM_ELEMENT_IDS.itemName} label={ITEM_TEXT.itemName} required hint={ITEM_TEXT.itemNameHint}>
          <PosInput
            id={ITEM_ELEMENT_IDS.itemName}
            value={form.item_name}
            onChange={(e) => dispatch({ type: "patch", patch: { item_name: e.target.value } })}
            maxLength={200}
          />
        </LabeledField>
        <SkuField />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <LabeledField htmlFor="itemPrintName" label={ITEM_TEXT.printName} required hint={ITEM_TEXT.printNameHint}>
          <PosInput
            id="itemPrintName"
            value={form.item_print_name}
            onChange={(e) => dispatch({ type: "patch", patch: { item_print_name: e.target.value } })}
            maxLength={60}
          />
        </LabeledField>
        <LabeledField
          htmlFor="itemAlias"
          label={ITEM_TEXT.alias}
          aside={<span className="text-3xs text-muted-foreground">{ITEM_TEXT.optional}</span>}
          hint={ITEM_TEXT.aliasHint}
        >
          <PosInput id="itemAlias" value={form.item_alias} onChange={(e) => dispatch({ type: "patch", patch: { item_alias: e.target.value } })} maxLength={200} />
        </LabeledField>
        <BarcodeField />
      </div>

      <LabeledField label={ITEM_TEXT.trackingType} required>
        <TrackingTypePicker name="itemTracking" value={form.tracking} onChange={(tracking) => dispatch({ type: "patch", patch: { tracking } })} />
      </LabeledField>
      {form.tracking === "hybrid" && <BundleComponentsEditor />}

      <div className="grid gap-4 md:grid-cols-3">
        <ParentProductField />
        <HsnField />
        <GstSlabField />
      </div>
    </FormSection>
  );
}

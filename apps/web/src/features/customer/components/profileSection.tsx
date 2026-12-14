"use client";

import { Lock, Warehouse } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { LabeledField } from "@/components/form/labeledField";
import { PosInput } from "@/features/pos/components/posInput";
import { usePosLocations } from "@/features/pos/hooks/usePosLocations";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { useCustomerOptions } from "../hooks/useCustomerOptions";
import { useNextCustomerCode } from "../hooks/useNextCustomerCode";
import { CUSTOMER_ELEMENT_IDS } from "../lib/customerElementIds";
import { formatCustomerCode } from "../lib/formatCustomerCode";
import { formatLocationCode } from "../lib/formatLocationCode";
import { CustomerSection } from "./customerSection";
import { CustomerTypePicker } from "./customerTypePicker";
import { GstinField } from "./gstinField";

/** 01 Customer Profile & Classification: type, legal name, contact person, code, origin location, GSTIN. */
export function ProfileSection() {
  const { state, dispatch, customer } = useCustomerEditor();
  const form = state.form;
  const options = useCustomerOptions();
  const locations = usePosLocations().data ?? [];
  const nextCode = useNextCustomerCode(!customer);
  const code = customer?.customer_master_code ?? nextCode.data?.next_customer_master_code;
  const location = locations.find((l) => l.id === form.customer_location_id);

  return (
    <CustomerSection number="01" title={CUSTOMER_TEXT.sectionProfile} aside={CUSTOMER_TEXT.sectionProfileHint}>
      <LabeledField label={CUSTOMER_TEXT.customerType} required>
        <CustomerTypePicker types={options.data?.customer_types ?? []} value={form.customer_type} onChange={(type) => dispatch({ type: "patch", patch: { customer_type: type } })} />
      </LabeledField>

      <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
        <LabeledField htmlFor={CUSTOMER_ELEMENT_IDS.customerName} label={CUSTOMER_TEXT.legalName} required hint={CUSTOMER_TEXT.legalNameHint}>
          <PosInput
            id={CUSTOMER_ELEMENT_IDS.customerName}
            value={form.customer_name}
            maxLength={120}
            onChange={(e) => dispatch({ type: "patch", patch: { customer_name: e.target.value } })}
            className="h-10 bg-secondary text-sm"
          />
        </LabeledField>
        <LabeledField htmlFor="customer-contact" label={CUSTOMER_TEXT.contactPerson} hint={CUSTOMER_TEXT.contactPersonHint}>
          <PosInput
            id="customer-contact"
            value={form.customer_contact_person}
            maxLength={120}
            onChange={(e) => dispatch({ type: "patch", patch: { customer_contact_person: e.target.value } })}
            className="h-10 bg-secondary text-sm"
          />
        </LabeledField>
        <LabeledField htmlFor="customer-code" label={CUSTOMER_TEXT.customerCode} hint={CUSTOMER_TEXT.customerCodeHint}>
          <div className="relative">
            <PosInput id="customer-code" readOnly value={code ? formatCustomerCode(code) : "…"} className="h-10 bg-secondary pr-8 font-semibold" />
            <Lock aria-hidden className="absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-primary" />
          </div>
        </LabeledField>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <LabeledField htmlFor="customer-location" label={CUSTOMER_TEXT.originLocation} required hint={CUSTOMER_TEXT.originLocationHint}>
          <div className="relative">
            <Warehouse aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-primary" />
            <select
              id="customer-location"
              value={form.customer_location_id}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_location_id: e.target.value } })}
              className="h-10 w-full appearance-none rounded-lg border border-border bg-secondary pr-20 pl-8 text-xs font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">{CUSTOMER_TEXT.selectLocation}</option>
              {locations.map((l) => (
                <option key={l.id} value={l.id}>
                  {formatLocationCode(l.location_master_code)} - {l.location_name}
                </option>
              ))}
            </select>
            {location?.city && (
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-3xs font-semibold text-muted-foreground uppercase">{location.city}</span>
            )}
          </div>
        </LabeledField>
        <GstinField />
      </div>
    </CustomerSection>
  );
}

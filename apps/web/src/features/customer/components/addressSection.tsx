"use client";

import { CUSTOMER_TEXT, INDIAN_STATES } from "@zimple/shared";
import { LabeledField } from "@/components/form/labeledField";
import { Pill } from "@/components/layout/pill";
import { PosInput } from "@/features/pos/components/posInput";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { useCustomerPincode } from "../hooks/useCustomerPincode";
import { useGstinCheck } from "../hooks/useGstinCheck";
import { useSupplyType } from "../hooks/useSupplyType";
import { CustomerSection } from "./customerSection";

const STATES = INDIAN_STATES.filter((s) => s.value);

/** 03 Billing Address & Regional Geography: address, pincode (fills district / city / state), city, state with the tax split. */
export function AddressSection() {
  const { state, dispatch } = useCustomerEditor();
  const form = state.form;
  useCustomerPincode();
  const gstin = useGstinCheck(form.customer_gstin).data;
  const supply = useSupplyType(form.customer_location_id, form.customer_state_code, gstin?.id ?? "").data;
  // A valid GSTIN decides the state; the field then follows it.
  const stateCode = gstin?.state_code ?? form.customer_state_code;

  return (
    <CustomerSection number="03" title={CUSTOMER_TEXT.sectionAddress} aside={CUSTOMER_TEXT.sectionAddressHint}>
      <LabeledField htmlFor="customer-add1" label={CUSTOMER_TEXT.address} required>
        <div className="grid gap-2 md:grid-cols-[3fr_2fr]">
          <PosInput
            id="customer-add1"
            value={form.customer_add1}
            maxLength={220}
            placeholder={CUSTOMER_TEXT.address1}
            onChange={(e) => dispatch({ type: "patch", patch: { customer_add1: e.target.value } })}
            className="h-10 bg-secondary"
          />
          <PosInput
            aria-label={CUSTOMER_TEXT.address2}
            value={form.customer_add2}
            maxLength={120}
            placeholder={CUSTOMER_TEXT.address2}
            onChange={(e) => dispatch({ type: "patch", patch: { customer_add2: e.target.value } })}
            className="h-10 bg-secondary"
          />
        </div>
      </LabeledField>

      <div className="grid gap-4 md:grid-cols-3">
        <LabeledField htmlFor="customer-pincode" label={CUSTOMER_TEXT.pincode} required hint={CUSTOMER_TEXT.pincodeHint}>
          <div className="relative">
            <PosInput
              id="customer-pincode"
              inputMode="numeric"
              maxLength={6}
              value={form.customer_pincode}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_pincode: e.target.value.replace(/\D/g, "").slice(0, 6) } })}
              className="h-10 bg-secondary pr-28 font-semibold"
            />
            {form.customer_district && (
              <Pill tone="indigo" className="absolute top-1/2 right-2 max-w-24 -translate-y-1/2 truncate">
                {form.customer_district}
              </Pill>
            )}
          </div>
        </LabeledField>
        <LabeledField htmlFor="customer-city" label={CUSTOMER_TEXT.city} required>
          <PosInput
            id="customer-city"
            value={form.customer_city}
            maxLength={60}
            onChange={(e) => dispatch({ type: "patch", patch: { customer_city: e.target.value } })}
            className="h-10 bg-secondary"
          />
        </LabeledField>
        <LabeledField htmlFor="customer-state" label={CUSTOMER_TEXT.state} required hint={CUSTOMER_TEXT.stateHint}>
          <div className="relative">
            <select
              id="customer-state"
              value={stateCode}
              disabled={!!gstin}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_state_code: e.target.value } })}
              className="h-10 w-full appearance-none rounded-lg border border-border bg-secondary pr-32 pl-3 text-xs font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:text-foreground"
            >
              <option value="">{CUSTOMER_TEXT.selectState}</option>
              {STATES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.value} - {s.label.replace(/ \(\d+\)$/, "")}
                </option>
              ))}
            </select>
            {supply && (
              <Pill tone={supply.supply_type === "intra_state" ? "soft" : "caution"} className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2">
                {supply.label}
              </Pill>
            )}
          </div>
        </LabeledField>
      </div>
    </CustomerSection>
  );
}

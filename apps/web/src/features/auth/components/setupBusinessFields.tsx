"use client";

import { useGstinAutofill, type SetupBusinessInput } from "@zimple/shared";
import { FormCheckbox } from "@/components/form/formCheckbox";
import { FormSelectField } from "@/components/form/formSelectField";
import { FormTextField } from "@/components/form/formTextField";
import {
  BUSINESS_CONSTITUTIONS,
  BUSINESS_INDUSTRIES,
  INDIAN_STATES,
  POS_COUNTER_OPTIONS,
  SETUP_BUSINESS_FIELDS,
} from "@/lib/constants";
import { EInvoicingCheckbox } from "./eInvoicingCheckbox";
import { GstinField } from "./gstinField";

type Values = SetupBusinessInput;

const F = SETUP_BUSINESS_FIELDS;

/** Every Business Setup input, laid out like the Figma design. Must sit inside a FormProvider. */
export function SetupBusinessFields() {
  const { noGstin, gstinVerified } = useGstinAutofill();

  return (
    <>
      <FormTextField<Values> name="legalName" label={F.legalName.label} required autoComplete="organization" placeholder={F.legalName.placeholder} />

      <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
        <FormSelectField<Values> name="constitution" label={F.constitution.label} required options={BUSINESS_CONSTITUTIONS} />
        <FormSelectField<Values> name="industry" label={F.industry.label} required options={BUSINESS_INDUSTRIES} />
      </div>

      <div className="flex flex-col gap-2">
        {!noGstin && <GstinField verified={gstinVerified} />}
        <FormCheckbox<Values> name="noGstin">
          <span className="text-xs leading-4 text-slate-600">{F.noGstin.label}</span>
        </FormCheckbox>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
        <FormTextField<Values>
          name="pan"
          label={F.pan.label}
          required
          maxLength={10}
          readOnly={gstinVerified}
          description={gstinVerified ? F.pan.autoDescription : undefined}
          placeholder={F.pan.placeholder}
          className="tracking-[0.7px] uppercase read-only:bg-slate-50 placeholder:tracking-normal placeholder:normal-case"
        />
        <FormSelectField<Values> name="posCounters" label={F.posCounters.label} required options={POS_COUNTER_OPTIONS} />
      </div>

      <FormTextField<Values> name="address" label={F.address.label} required autoComplete="street-address" placeholder={F.address.placeholder} />
      <FormTextField<Values> name="locality" label={F.locality.label} hint={F.locality.hint} placeholder={F.locality.placeholder} />

      <div className="grid gap-5 sm:grid-cols-3 sm:gap-4">
        <FormTextField<Values>
          name="pincode"
          label={F.pincode.label}
          required
          inputMode="numeric"
          maxLength={6}
          autoComplete="postal-code"
          placeholder={F.pincode.placeholder}
        />
        <FormTextField<Values> name="city" label={F.city.label} required autoComplete="address-level2" placeholder={F.city.placeholder} />
        <FormSelectField<Values> name="state" label={F.state.label} required options={INDIAN_STATES} />
      </div>

      {!noGstin && <EInvoicingCheckbox />}
    </>
  );
}

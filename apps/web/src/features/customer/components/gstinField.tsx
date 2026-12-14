"use client";

import { CUSTOMER_GSTIN_LENGTH, CUSTOMER_TEXT } from "@zimple/shared";
import { LabeledField } from "@/components/form/labeledField";
import { Pill } from "@/components/layout/pill";
import { PosInput } from "@/features/pos/components/posInput";
import { toApiError } from "@/services/toApiError";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { useGstinCheck } from "../hooks/useGstinCheck";

/** GSTIN / UIN with a live check: Valid + state / PAN, already used by another customer, or the backend's error. */
export function GstinField() {
  const { state, dispatch, customer } = useCustomerEditor();
  const { customer_gstin: gstin, customer_type: type } = state.form;
  const check = useGstinCheck(gstin);
  const taken = check.data?.existing_customer && check.data.existing_customer.id !== customer?.id ? check.data.existing_customer : null;
  const portalActive = customer?.customer_gstin === gstin.toUpperCase() && customer.customer_gstin_status?.toLowerCase() === "active";

  let hint = <span>{CUSTOMER_TEXT.gstinOptional}</span>;
  if (check.isError) hint = <span className="text-destructive">{toApiError(check.error).message}</span>;
  else if (taken) hint = <span className="text-destructive">{CUSTOMER_TEXT.gstinTaken(taken.customer_name)}</span>;
  else if (portalActive) hint = <span className="font-semibold text-success">{CUSTOMER_TEXT.gstinActive}</span>;
  else if (check.data) hint = <span className="font-semibold text-success">{CUSTOMER_TEXT.gstinHint(check.data.state_name ?? check.data.state_code, check.data.pan)}</span>;

  return (
    <LabeledField htmlFor="customer-gstin" label={CUSTOMER_TEXT.gstin} required={type === "b2b_wholesale"} hint={hint}>
      <div className="relative">
        <PosInput
          id="customer-gstin"
          value={gstin}
          maxLength={CUSTOMER_GSTIN_LENGTH}
          placeholder={CUSTOMER_TEXT.gstinPlaceholder}
          aria-invalid={check.isError || !!taken}
          onChange={(e) => dispatch({ type: "patch", patch: { customer_gstin: e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, "") } })}
          className="h-10 bg-secondary pr-20 font-semibold tracking-wide uppercase"
        />
        <span className="absolute top-1/2 right-2 -translate-y-1/2">
          {check.isFetching && <Pill tone="soft">{CUSTOMER_TEXT.gstinChecking}</Pill>}
          {!check.isFetching && check.data && !taken && <Pill tone="mint">{CUSTOMER_TEXT.gstinValid}</Pill>}
          {!check.isFetching && (check.isError || taken) && <Pill tone="danger">{CUSTOMER_TEXT.gstinInvalid}</Pill>}
        </span>
      </div>
    </LabeledField>
  );
}

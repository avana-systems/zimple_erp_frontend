"use client";

import { useState } from "react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { PosFieldLabel } from "@/features/pos/components/posFieldLabel";
import { PosInput } from "@/features/pos/components/posInput";
import { toApiError } from "@/services/toApiError";
import { useCreateSupplier } from "../hooks/useCreateSupplier";

const FIELDS = [
  { name: "acc_name", label: PURCHASE_TEXT.supplierName, placeholder: PURCHASE_TEXT.supplierNamePlaceholder },
  { name: "acc_gstin", label: PURCHASE_TEXT.gstin, placeholder: PURCHASE_TEXT.gstinPlaceholder },
  { name: "acc_mob", label: PURCHASE_TEXT.mobile, placeholder: PURCHASE_TEXT.mobilePlaceholder },
  { name: "acc_cred_period", label: PURCHASE_TEXT.creditDays, placeholder: "30" },
] as const;

type Values = Record<(typeof FIELDS)[number]["name"], string>;

/** Add New Supplier: name, GSTIN, mobile and credit days; the new supplier goes straight on the bill. */
export function NewSupplierForm({ onDone }: { onDone: () => void }) {
  const create = useCreateSupplier();
  const [values, setValues] = useState<Values>({ acc_name: "", acc_gstin: "", acc_mob: "", acc_cred_period: "" });

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        create.mutate(
          {
            acc_name: values.acc_name.trim(),
            ...(values.acc_gstin.trim() ? { acc_gstin: values.acc_gstin.trim().toUpperCase() } : {}),
            ...(values.acc_mob.trim() ? { acc_mob: values.acc_mob.trim() } : {}),
            ...(values.acc_cred_period.trim() ? { acc_cred_period: Number.parseInt(values.acc_cred_period, 10) } : {}),
          },
          { onSuccess: onDone },
        );
      }}
    >
      {FIELDS.map((field) => (
        <div key={field.name} className="flex flex-col gap-1">
          <PosFieldLabel htmlFor={`supplier-${field.name}`}>{field.label}</PosFieldLabel>
          <PosInput
            id={`supplier-${field.name}`}
            required={field.name === "acc_name"}
            inputMode={field.name === "acc_cred_period" || field.name === "acc_mob" ? "numeric" : undefined}
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
          />
        </div>
      ))}
      {create.error && <p className="text-3xs text-destructive">{toApiError(create.error).message}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={onDone} className="flex-1 rounded-md bg-secondary px-2 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted">
          {PURCHASE_TEXT.cancel}
        </button>
        <button type="submit" disabled={create.isPending} className="flex-1 rounded-md bg-primary px-2 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-50">
          {PURCHASE_TEXT.addSupplier}
        </button>
      </div>
    </form>
  );
}

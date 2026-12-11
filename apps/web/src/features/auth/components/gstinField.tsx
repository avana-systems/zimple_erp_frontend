"use client";

import { RefreshCw } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { SetupBusinessInput } from "@zimple/shared";
import { FormField } from "@/components/form/formField";
import { TextInput } from "@/components/form/textInput";
import { useFieldError } from "@/components/form/useFieldError";
import { SETUP_BUSINESS_FIELDS, SETUP_BUSINESS_TEXT } from "@/lib/constants";
import { getErrorId } from "@/lib/utils/getErrorId";

/** GSTIN input with a "Verified" badge once the number is valid, and a button that re-checks it. */
export function GstinField({ verified }: { verified: boolean }) {
  const { register, trigger } = useFormContext<SetupBusinessInput>();
  const error = useFieldError<SetupBusinessInput>("gstin");

  return (
    <FormField
      id="gstin"
      label={SETUP_BUSINESS_FIELDS.gstin.label}
      required
      error={error}
      action={
        <button
          type="button"
          onClick={() => trigger("gstin")}
          className="flex shrink-0 items-center gap-1 text-2xs font-semibold text-teal-700 hover:underline"
        >
          <RefreshCw aria-hidden className="size-3" />
          {SETUP_BUSINESS_TEXT.autoFetch}
        </button>
      }
    >
      <div className="relative">
        <TextInput
          id="gstin"
          maxLength={15}
          autoComplete="off"
          placeholder={SETUP_BUSINESS_FIELDS.gstin.placeholder}
          className="pt-2 pr-20 pb-[9px] text-sm leading-5 font-semibold tracking-[0.7px] uppercase placeholder:font-normal placeholder:tracking-normal placeholder:normal-case"
          aria-invalid={!!error}
          aria-describedby={getErrorId("gstin", !!error)}
          {...register("gstin")}
        />
        {verified && (
          <span className="absolute right-1 bottom-2 flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-3xs font-bold text-emerald-700">
            <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
            {SETUP_BUSINESS_TEXT.verified}
          </span>
        )}
      </div>
    </FormField>
  );
}

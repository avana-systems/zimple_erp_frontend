"use client";

import { useFormContext } from "react-hook-form";
import type { SetupBusinessInput } from "@zimple/shared";
import { CAPS_INPUT_CLASS } from "@/components/form/fieldVariantContext";
import { FormField } from "@/components/form/formField";
import { TextInput } from "@/components/form/textInput";
import { useFieldError } from "@/components/form/useFieldError";
import { SETUP_BUSINESS_FIELDS, SETUP_BUSINESS_TEXT } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { getErrorId } from "@/lib/utils/getErrorId";
import { usePincodeAutofill } from "../hooks/usePincodeAutofill";

/** Pincode input that fills city and state, with an "Auto-filled" tag once it has. */
export function PincodeField({ gstinVerified }: { gstinVerified: boolean }) {
  const { register } = useFormContext<SetupBusinessInput>();
  const error = useFieldError<SetupBusinessInput>("pincode");
  const { lookingUp, autoFilled } = usePincodeAutofill(gstinVerified);
  const status = lookingUp ? SETUP_BUSINESS_TEXT.lookingUp : autoFilled ? SETUP_BUSINESS_TEXT.autoFilled : null;

  return (
    <FormField id="pincode" label={SETUP_BUSINESS_FIELDS.pincode.label} required error={error}>
      <div className="relative">
        <TextInput
          id="pincode"
          inputMode="numeric"
          maxLength={6}
          autoComplete="postal-code"
          placeholder={SETUP_BUSINESS_FIELDS.pincode.placeholder}
          className={cn(CAPS_INPUT_CLASS, "pr-16")}
          aria-invalid={!!error}
          aria-describedby={getErrorId("pincode", !!error)}
          {...register("pincode")}
        />
        {status && (
          <span
            aria-live="polite"
            className={cn("absolute right-0 bottom-2 text-3xs font-bold", lookingUp ? "text-slate-400" : "text-teal-600")}
          >
            {status}
          </span>
        )}
      </div>
    </FormField>
  );
}

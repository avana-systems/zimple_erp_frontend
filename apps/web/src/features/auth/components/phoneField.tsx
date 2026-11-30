"use client";

import { useFormContext } from "react-hook-form";
import type { CreateAccountInput } from "@zimple/shared";
import { FormField } from "@/components/form/formField";
import { useFieldError } from "@/components/form/useFieldError";
import { CREATE_ACCOUNT_FIELDS } from "@/lib/constants";
import { getErrorId } from "@/lib/utils/getErrorId";
import { PhoneInput } from "./phoneInput";

/** "Phone (Mobile)" field: calling code + number, connected to the Create Account form. */
export function PhoneField() {
  const { register } = useFormContext<CreateAccountInput>();
  const error = useFieldError<CreateAccountInput>("mobile");

  return (
    <FormField id="mobile" label={CREATE_ACCOUNT_FIELDS.mobile.label} required error={error}>
      <PhoneInput
        id="mobile"
        autoComplete="tel-national"
        placeholder={CREATE_ACCOUNT_FIELDS.mobile.placeholder}
        aria-invalid={!!error}
        aria-describedby={getErrorId("mobile", !!error)}
        callingCodeProps={register("callingCode")}
        {...register("mobile")}
      />
    </FormField>
  );
}

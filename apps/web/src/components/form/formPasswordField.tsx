"use client";

import type { ComponentProps } from "react";
import { useFormContext, useWatch, type FieldValues, type Path } from "react-hook-form";
import { getErrorId } from "@/lib/utils/getErrorId";
import { getPasswordStrength } from "@zimple/shared";
import { FormField } from "./formField";
import { PasswordInput } from "./passwordInput";
import { PasswordStrengthBar } from "./passwordStrengthBar";
import { useFieldError } from "./useFieldError";

type FormPasswordFieldProps<T extends FieldValues> = Omit<ComponentProps<"input">, "name" | "id" | "type"> & {
  name: Path<T>;
  label: string;
  required?: boolean;
  hint?: string;
  /** Pass the minimum length to show the strength bar (sign-up); leave out for login forms. */
  strengthMinLength?: number;
};

/** Label + password input with show/hide + optional strength bar + error. */
export function FormPasswordField<T extends FieldValues>({
  name,
  label,
  required,
  hint,
  strengthMinLength,
  ...inputProps
}: FormPasswordFieldProps<T>) {
  const { register, control } = useFormContext<T>();
  const error = useFieldError<T>(name);
  const value: string = useWatch({ control, name }) ?? "";

  return (
    <FormField id={name} label={label} required={required} hint={hint} error={error}>
      <PasswordInput
        id={name}
        aria-invalid={!!error}
        aria-describedby={getErrorId(name, !!error)}
        {...inputProps}
        {...register(name)}
      />
      {strengthMinLength !== undefined && (
        <PasswordStrengthBar score={getPasswordStrength(value, strengthMinLength)} />
      )}
    </FormField>
  );
}

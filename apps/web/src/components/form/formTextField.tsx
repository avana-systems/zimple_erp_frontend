"use client";

import type { ComponentProps } from "react";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";
import { cn } from "@/lib/utils/cn";
import { getErrorId } from "@/lib/utils/getErrorId";
import { CAPS_INPUT_CLASS } from "./fieldVariantContext";
import { useFieldVariant } from "./useFieldVariant";
import { FormField } from "./formField";
import { TextInput } from "./textInput";
import { useFieldError } from "./useFieldError";

type FormTextFieldProps<T extends FieldValues> = Omit<ComponentProps<"input">, "name" | "id"> & {
  name: Path<T>;
  label: string;
  required?: boolean;
  hint?: string;
  description?: string;
};

/** Label + text input + error, connected to the surrounding form by `name`. */
export function FormTextField<T extends FieldValues>({ name, label, required, hint, description, className, ...inputProps }: FormTextFieldProps<T>) {
  const { register } = useFormContext<T>();
  const error = useFieldError<T>(name);
  const caps = useFieldVariant() === "caps";

  return (
    <FormField id={name} label={label} required={required} hint={hint} description={description} error={error}>
      <TextInput
        id={name}
        aria-invalid={!!error}
        aria-describedby={getErrorId(name, !!error)}
        className={cn(caps && CAPS_INPUT_CLASS, className)}
        {...inputProps}
        {...register(name)}
      />
    </FormField>
  );
}

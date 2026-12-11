"use client";

import { useFormContext, type FieldValues, type Path } from "react-hook-form";
import { useFieldVariant } from "./useFieldVariant";
import { FormField } from "./formField";
import { SelectInput } from "./selectInput";
import { useFieldError } from "./useFieldError";

type FormSelectFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  options: readonly { value: string; label: string }[];
  required?: boolean;
};

/** Label + dropdown + error, connected to the surrounding form by `name`. */
export function FormSelectField<T extends FieldValues>({ name, label, options, required }: FormSelectFieldProps<T>) {
  const { register } = useFormContext<T>();
  const error = useFieldError<T>(name);
  const caps = useFieldVariant() === "caps";

  return (
    <FormField id={name} label={label} required={required} error={error}>
      <SelectInput id={name} options={options} variant={caps ? "underline" : "default"} {...register(name)} />
    </FormField>
  );
}

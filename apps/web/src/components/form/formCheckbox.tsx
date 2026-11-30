"use client";

import type { ReactNode } from "react";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";
import { getErrorId } from "@/lib/utils/getErrorId";
import { Checkbox } from "./checkbox";
import { FieldError } from "./fieldError";
import { useFieldError } from "./useFieldError";

type FormCheckboxProps<T extends FieldValues> = { name: Path<T>; children: ReactNode; className?: string };

/** Checkbox with its label (any content) and error, connected to the surrounding form by `name`. */
export function FormCheckbox<T extends FieldValues>({ name, children, className }: FormCheckboxProps<T>) {
  const { register } = useFormContext<T>();
  const error = useFieldError<T>(name);

  return (
    <div className={className}>
      <label className="flex items-start gap-2.5">
        <Checkbox
          className="mt-0.5"
          aria-invalid={!!error}
          aria-describedby={getErrorId(name, !!error)}
          {...register(name)}
        />
        {children}
      </label>
      {error && <FieldError id={`${name}-error`} message={error} className="mt-1 pl-6" />}
    </div>
  );
}

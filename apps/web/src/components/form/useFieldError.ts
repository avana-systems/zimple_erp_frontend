"use client";

import { get, useFormState, type FieldError, type FieldValues, type Path } from "react-hook-form";

/** Error message for one field of the surrounding form (needs a `FormProvider`). */
export function useFieldError<T extends FieldValues>(name: Path<T>): string | undefined {
  const { errors } = useFormState<T>({ name });
  const error: FieldError | undefined = get(errors, name);
  return error?.message;
}

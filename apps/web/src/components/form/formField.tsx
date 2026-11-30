import type { ReactNode } from "react";
import { FieldError } from "./fieldError";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/** Label, optional hint, the input itself and its error message. */
export function FormField({ id, label, required, hint, error, children }: FormFieldProps) {
  return (
    <div className="flex w-full flex-col gap-1">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="flex gap-1 text-xs leading-4 tracking-[0.3px]">
          {required && <span className="text-slate-400">*</span>}
          <span className="font-semibold text-slate-600">{label}</span>
        </label>
        {hint && <span className="text-[11px] leading-4 tracking-[0.3px] text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}

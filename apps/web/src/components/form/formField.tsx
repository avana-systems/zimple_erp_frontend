import type { ReactNode } from "react";
import { FieldError } from "./fieldError";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  /** Shown at the right of the label instead of the hint, e.g. a small button. */
  action?: ReactNode;
  /** Helper text under the input. */
  description?: string;
  error?: string;
  children: ReactNode;
};

/** Label, optional hint or action, the input itself, helper text and error message. */
export function FormField({ id, label, required, hint, action, description, error, children }: FormFieldProps) {
  return (
    <div className="flex w-full flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="flex gap-1 text-xs leading-4 tracking-[0.3px]">
          {required && <span className="text-slate-400">*</span>}
          <span className="font-semibold text-slate-600">{label}</span>
        </label>
        {action ?? (hint && <span className="text-[11px] leading-4 tracking-[0.3px] text-slate-400">{hint}</span>)}
      </div>
      {children}
      {description && <p className="text-[10px] leading-[15px] text-slate-400">{description}</p>}
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}

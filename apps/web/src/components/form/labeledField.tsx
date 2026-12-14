import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type LabeledFieldProps = {
  htmlFor?: string;
  label: string;
  required?: boolean;
  aside?: ReactNode;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Label (with * when mandatory and a note on the right), the control, and a grey hint below it. */
export function LabeledField({ htmlFor, label, required, aside, hint, className, children }: LabeledFieldProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={htmlFor} className="text-2xs font-semibold text-foreground">
          {label}
          {required && <span className="ml-0.5 text-destructive">*</span>}
        </label>
        {aside}
      </div>
      {children}
      {hint && <p className="text-3xs leading-4 text-muted-foreground">{hint}</p>}
    </div>
  );
}

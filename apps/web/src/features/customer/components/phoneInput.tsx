import type { ComponentProps } from "react";
import { CUSTOMER_PHONE_PREFIX } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import { formatLocalPhone } from "../lib/formatLocalPhone";

type PhoneInputProps = Omit<ComponentProps<"input">, "onChange" | "value"> & { value: string; onChange: (digits: string) => void };

/** "+91" then the 10-digit number shown as "98101 23456"; only digits are kept. */
export function PhoneInput({ value, onChange, className, ...props }: PhoneInputProps) {
  return (
    <div className={cn("flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20", className)}>
      <span className="text-xs text-muted-foreground">{CUSTOMER_PHONE_PREFIX}</span>
      <input
        type="tel"
        inputMode="numeric"
        maxLength={11}
        value={formatLocalPhone(value)}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 10))}
        className="min-w-0 flex-1 bg-transparent text-sm font-semibold tracking-wide text-foreground outline-none disabled:text-muted-foreground"
        {...props}
      />
    </div>
  );
}

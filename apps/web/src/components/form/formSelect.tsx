import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

type FormSelectProps = ComponentProps<"select"> & { options: { value: string; label: string }[]; placeholder: string };

/** Bordered select matching PosInput, with an empty placeholder option. */
export function FormSelect({ options, placeholder, className, ...props }: FormSelectProps) {
  return (
    <select
      className={cn(
        "h-9 w-full rounded-lg border border-border bg-white px-2.5 text-xs text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-secondary disabled:text-muted-foreground",
        className,
      )}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

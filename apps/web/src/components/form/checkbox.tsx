import type { ComponentProps } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

/** Teal checkbox from the Figma design. */
export function Checkbox({ className, ...props }: ComponentProps<"input">) {
  return (
    <span className={cn("relative flex size-4 shrink-0", className)}>
      <input
        type="checkbox"
        className="peer size-4 cursor-pointer appearance-none rounded border border-slate-300 bg-white checked:border-teal-600 checked:bg-teal-600 focus-visible:ring-2 focus-visible:ring-teal-600/40"
        {...props}
      />
      <Check
        aria-hidden
        strokeWidth={3}
        className="pointer-events-none absolute inset-0 m-auto hidden size-3 text-white peer-checked:block"
      />
    </span>
  );
}

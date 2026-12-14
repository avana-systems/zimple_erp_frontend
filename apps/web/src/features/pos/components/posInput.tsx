import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Bordered compact input used across the POS panels. */
export function PosInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-9 w-full rounded-lg border border-border bg-white px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-secondary aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

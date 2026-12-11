import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Small grey button used in panel headers and table footers, e.g. "Filter by HSN", "Next". */
export function SoftButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={cn("rounded bg-muted px-2.5 py-1 text-2xs font-semibold text-foreground hover:bg-border", className)}>
      {children}
    </button>
  );
}

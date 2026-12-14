import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type SoftButtonProps = { className?: string; onClick?: () => void; disabled?: boolean; pressed?: boolean; children: ReactNode };

/** Small grey button used in panel headers and table footers, e.g. "Filter by HSN", "Next". */
export function SoftButton({ className, onClick, disabled, pressed, children }: SoftButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      className={cn("rounded bg-muted px-2.5 py-1 text-2xs font-semibold text-foreground hover:bg-border disabled:cursor-not-allowed disabled:opacity-50", className)}
    >
      {children}
    </button>
  );
}

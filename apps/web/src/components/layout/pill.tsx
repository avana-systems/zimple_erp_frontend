import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Colour of a Pill. */
export type Tone = "mint" | "indigo" | "caution" | "danger" | "soft";

const TONE_CLASSES: Record<Tone, string> = {
  mint: "bg-mint text-mint-foreground",
  indigo: "bg-muted text-primary-strong",
  caution: "bg-caution-soft text-caution",
  danger: "bg-danger-soft text-danger-strong",
  soft: "bg-secondary text-muted-foreground",
};

type PillProps = { tone: Tone; rounded?: "full" | "sm"; className?: string; children: ReactNode };

/** Small coloured status label, e.g. "Optimal", "Critical", "34 Consignments". */
export function Pill({ tone, rounded = "sm", className, children }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 px-1.5 py-0.5 text-[11px] leading-[16.5px] font-bold",
        rounded === "full" ? "rounded-full" : "rounded",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

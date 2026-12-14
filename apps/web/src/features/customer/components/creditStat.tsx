import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** One white tile of the credit health snapshot: small caps label, big figure, optional note. */
export function CreditStat({ label, value, note, className }: { label: string; value: string; note?: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-white px-3 py-2.5">
      <span className="text-3xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</span>
      <span className={cn("font-heading text-lg leading-6 font-semibold", className)}>
        {value}
        {note && <span className="ml-1 text-3xs font-semibold">{note}</span>}
      </span>
    </div>
  );
}

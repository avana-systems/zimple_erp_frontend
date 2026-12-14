import type { ReactNode } from "react";

/** Label and amount on one line of the settlement summary. */
export function SettlementRow({ label, value, valueClassName }: { label: ReactNode; value: string; valueClassName?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 text-2xs">
      <span className="text-muted-foreground">{label}</span>
      <span className={valueClassName ?? "font-semibold text-foreground"}>{value}</span>
    </div>
  );
}

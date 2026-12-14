import { cn } from "@/lib/utils/cn";
import type { KpiRowData } from "../lib/dashboardTypes";
import { Pill } from "@/components/layout/pill";

const ROW_TONES: Record<NonNullable<KpiRowData["tone"]>, string> = {
  danger: "text-destructive",
  success: "text-success",
  caution: "text-caution",
  indigo: "text-primary-strong",
};

/** Label/value line inside a KPI details box. `small` is the 11px semibold style. */
export function KpiRow({ row, small }: { row: KpiRowData; small?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between gap-2", small ? "text-label font-semibold" : "text-xs leading-4")}>
      <span className="flex items-center gap-1 text-muted-foreground">
        {row.dot && <span aria-hidden className={cn("size-1.5 rounded-full", row.dot)} />}
        {row.label}
      </span>
      {row.badge ? (
        <Pill tone={row.badge} className="font-semibold">{row.value}</Pill>
      ) : (
        <span className={cn("text-right", small ? "" : "font-medium", row.tone ? ROW_TONES[row.tone] : "text-foreground")}>{row.value}</span>
      )}
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Full-width small button at the bottom of a KPI card, e.g. "Send reminders". */
export function KpiActionButton({ icon, className, children }: { icon: ReactNode; className: string; children: ReactNode }) {
  return (
    <button type="button" className={cn("flex w-full items-center justify-center gap-1.5 rounded px-2 py-1 text-label font-semibold", className)}>
      {icon}
      {children}
    </button>
  );
}

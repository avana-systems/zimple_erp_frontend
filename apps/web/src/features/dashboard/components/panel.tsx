import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** White rounded card with the faint drop shadow used across the dashboard. */
export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("rounded-xl bg-white shadow-card", className)}>{children}</section>;
}

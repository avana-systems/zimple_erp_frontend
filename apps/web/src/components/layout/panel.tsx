import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** White rounded card with the faint drop shadow used across the dashboard. */
export function Panel({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return <section id={id} className={cn("rounded-xl bg-white shadow-card", className)}>{children}</section>;
}

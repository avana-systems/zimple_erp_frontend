import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Uppercase grey column heading for the dashboard tables. */
export function TableHeading({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <th scope="col" className={cn("text-overline px-3 py-2.5 font-semibold text-muted-foreground uppercase", className)}>
      {children}
    </th>
  );
}

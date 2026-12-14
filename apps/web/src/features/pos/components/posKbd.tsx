import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Small key badge, e.g. F3 or ALT+S, shown next to the control it opens. */
export function PosKbd({ children, className }: { children: ReactNode; className?: string }) {
  return <kbd className={cn("rounded bg-muted px-1 font-sans text-3xs font-bold text-primary-strong", className)}>{children}</kbd>;
}

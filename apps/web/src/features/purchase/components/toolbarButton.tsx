import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Light button in the inward items toolbar (Import PO / GRN, Hold Bill, Recall, Clear Table). */
export function ToolbarButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn("flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted disabled:opacity-50", className)}
      {...props}
    />
  );
}

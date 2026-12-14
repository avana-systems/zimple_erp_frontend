import type { ReactNode } from "react";

/** Small grey label above a POS input, with an optional note on the right (e.g. "Tier", "B2B GSTIN"). */
export function PosFieldLabel({ htmlFor, children, aside }: { htmlFor?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={htmlFor} className="text-2xs font-medium text-muted-foreground">
        {children}
      </label>
      {aside}
    </div>
  );
}

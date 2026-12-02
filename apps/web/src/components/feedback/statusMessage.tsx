import type { ReactNode } from "react";

/** Teal confirmation box, announced to screen readers. */
export function StatusMessage({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="rounded-lg bg-teal-50 p-4 text-sm text-teal-700">
      {children}
    </div>
  );
}

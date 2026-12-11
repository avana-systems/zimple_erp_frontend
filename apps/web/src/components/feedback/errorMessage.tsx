import type { ReactNode } from "react";

/** Red error box, announced to screen readers straight away. */
export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
      {children}
    </div>
  );
}

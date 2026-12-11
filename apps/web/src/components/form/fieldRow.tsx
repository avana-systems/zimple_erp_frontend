import type { ReactNode } from "react";

/** Puts form fields side by side from the `sm` breakpoint up; stacked on phones. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">{children}</div>;
}

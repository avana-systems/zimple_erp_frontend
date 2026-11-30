import type { ReactNode } from "react";
import { AUTH_BACKGROUND } from "@/lib/constants";

/** Full-screen teal-to-blue gradient that wraps the sign-up pages. */
export function AuthBackground({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex min-h-screen flex-col justify-between gap-8 p-4 font-heading sm:p-8"
      style={{ backgroundImage: AUTH_BACKGROUND, backgroundAttachment: "fixed" }}
    >
      {children}
    </div>
  );
}

import type { ReactNode } from "react";
import { AUTH_BACKGROUND } from "@/lib/constants";

/** Full-screen teal-to-blue gradient that wraps the sign-up pages. */
export function AuthBackground({ children, background = AUTH_BACKGROUND }: { children: ReactNode; background?: string }) {
  return (
    <div
      className="flex min-h-screen flex-col gap-4 px-4 pt-6 pb-12 font-heading"
      style={{ backgroundImage: background, backgroundAttachment: "fixed" }}
    >
      {children}
    </div>
  );
}

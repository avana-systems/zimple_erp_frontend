import type { ReactNode } from "react";
import { AuthBackground } from "./authBackground";
import { AuthFooter } from "./authFooter";
import { AuthHeader } from "./authHeader";
import { TrustBadges } from "./trustBadges";

/** Frame for Sign In: the sign-up background, header, badges and footer, without the plan and steps. */
export function SignInLayout({ children }: { children: ReactNode }) {
  return (
    <AuthBackground>
      <AuthHeader />
      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center">
        {children}
        <TrustBadges />
      </main>
      <AuthFooter />
    </AuthBackground>
  );
}

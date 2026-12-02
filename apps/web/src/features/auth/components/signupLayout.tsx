import type { ReactNode } from "react";
import { AuthBackground } from "./authBackground";
import { AuthFooter } from "./authFooter";
import { AuthHeader } from "./authHeader";
import { PlanSummary } from "./planSummary";
import { SignupStepper } from "./signupStepper";
import { TrustBadges } from "./trustBadges";

type SignupLayoutProps = { step: number; children: ReactNode };

/** Frame shared by every sign-up step: background, header, plan, stepper, badges and footer. */
export function SignupLayout({ step, children }: SignupLayoutProps) {
  return (
    <AuthBackground>
      <AuthHeader />
      <main className="mx-auto flex w-full max-w-[576px] flex-col">
        <PlanSummary />
        <SignupStepper current={step} />
        {children}
        <TrustBadges />
      </main>
      <AuthFooter />
    </AuthBackground>
  );
}

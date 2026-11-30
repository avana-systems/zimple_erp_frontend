import type { Metadata } from "next";
import { AuthBackground } from "@/features/auth/components/authBackground";
import { AuthFooter } from "@/features/auth/components/authFooter";
import { AuthHeader } from "@/features/auth/components/authHeader";
import { CreateAccountForm } from "@/features/auth/components/createAccountForm";
import { PlanSummary } from "@/features/auth/components/planSummary";
import { SignupStepper } from "@/features/auth/components/signupStepper";
import { TrustBadges } from "@/features/auth/components/trustBadges";
import { APP_NAME, SIGNUP_STEPS } from "@/lib/constants";

export const metadata: Metadata = { title: `${SIGNUP_STEPS[0]} · ${APP_NAME}` };

export default function CreateAccountPage() {
  return (
    <AuthBackground>
      <AuthHeader />
      <main className="mx-auto flex w-full max-w-[576px] flex-col">
        <PlanSummary />
        <SignupStepper current={0} />
        <CreateAccountForm />
        <TrustBadges />
      </main>
      <AuthFooter />
    </AuthBackground>
  );
}

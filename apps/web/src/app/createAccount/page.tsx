import type { Metadata } from "next";
import { CreateAccountForm } from "@/features/auth/components/createAccountForm";
import { SignupLayout } from "@/features/auth/components/signupLayout";
import { APP_NAME, SIGNUP_STEPS } from "@/lib/constants";

export const metadata: Metadata = { title: `${SIGNUP_STEPS[0]} · ${APP_NAME}` };

export default function CreateAccountPage() {
  return (
    <SignupLayout step={0}>
      <CreateAccountForm />
    </SignupLayout>
  );
}

import type { Metadata } from "next";
import { SetupBusinessForm } from "@/features/auth/components/setupBusinessForm";
import { SignupLayout } from "@/features/auth/components/signupLayout";
import { APP_NAME, SIGNUP_STEPS } from "@/lib/constants";

export const metadata: Metadata = { title: `${SIGNUP_STEPS[1]} · ${APP_NAME}` };

export default function SetupBusinessPage() {
  return (
    <SignupLayout step={1}>
      <SetupBusinessForm />
    </SignupLayout>
  );
}

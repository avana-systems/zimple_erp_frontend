import type { Metadata } from "next";
import { SetupBusinessForm } from "@/features/auth/components/setupBusinessForm";
import { SignupGuard } from "@/features/auth/components/signupGuard";
import { SignupLayout } from "@/features/auth/components/signupLayout";
import { APP_NAME, BUSINESS_SETUP_BACKGROUND, SETUP_BUSINESS_TITLE } from "@/lib/constants";

export const metadata: Metadata = { title: `${SETUP_BUSINESS_TITLE} · ${APP_NAME}` };

export default function SetupBusinessPage() {
  return (
    <SignupLayout step={1} background={BUSINESS_SETUP_BACKGROUND}>
      <SignupGuard page="setupBusiness">
        <SetupBusinessForm />
      </SignupGuard>
    </SignupLayout>
  );
}

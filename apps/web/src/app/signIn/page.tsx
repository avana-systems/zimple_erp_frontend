import type { Metadata } from "next";
import { SignInForm } from "@/features/auth/components/signInForm";
import { SignInLayout } from "@/features/auth/components/signInLayout";
import { APP_NAME, SIGN_IN_TEXT } from "@/lib/constants";

export const metadata: Metadata = { title: `${SIGN_IN_TEXT.pageTitle} · ${APP_NAME}` };

export default function SignInPage() {
  return (
    <SignInLayout>
      <SignInForm />
    </SignInLayout>
  );
}

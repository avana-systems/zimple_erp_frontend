import type { Metadata } from "next";
import { POS_TEXT } from "@zimple/shared";
import { AppShell } from "@/components/layout/appShell";
import { SignupGuard } from "@/features/auth/components/signupGuard";
import { PosBillProvider } from "@/features/pos/components/posBillProvider";
import { PosScreen } from "@/features/pos/components/posScreen";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: `${POS_TEXT.pageTitle} · ${APP_NAME}` };

export default function PosPage() {
  return (
    <SignupGuard page="pos">
      <AppShell active="Sales">
        <PosBillProvider>
          <PosScreen />
        </PosBillProvider>
      </AppShell>
    </SignupGuard>
  );
}

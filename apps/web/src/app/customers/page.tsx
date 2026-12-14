import type { Metadata } from "next";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { AppShell } from "@/components/layout/appShell";
import { SignupGuard } from "@/features/auth/components/signupGuard";
import { CustomerEditorProvider } from "@/features/customer/components/customerEditorProvider";
import { CustomerMasterScreen } from "@/features/customer/components/customerMasterScreen";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: `${CUSTOMER_TEXT.pageTitle} · ${APP_NAME}` };

export default function CustomerMasterPage() {
  return (
    <SignupGuard page="customers">
      <AppShell active="Customer Management">
        <CustomerEditorProvider>
          <CustomerMasterScreen />
        </CustomerEditorProvider>
      </AppShell>
    </SignupGuard>
  );
}

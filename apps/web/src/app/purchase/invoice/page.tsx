import type { Metadata } from "next";
import { PURCHASE_TEXT } from "@zimple/shared";
import { AppShell } from "@/components/layout/appShell";
import { SignupGuard } from "@/features/auth/components/signupGuard";
import { PurchaseBillProvider } from "@/features/purchase/components/purchaseBillProvider";
import { PurchaseScreen } from "@/features/purchase/components/purchaseScreen";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: `${PURCHASE_TEXT.pageTitle} · ${APP_NAME}` };

export default function PurchaseInvoicePage() {
  return (
    <SignupGuard page="purchase">
      <AppShell active="Purchase Management">
        <PurchaseBillProvider>
          <PurchaseScreen />
        </PurchaseBillProvider>
      </AppShell>
    </SignupGuard>
  );
}

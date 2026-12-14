import type { Metadata } from "next";
import { ITEM_TEXT } from "@zimple/shared";
import { AppShell } from "@/components/layout/appShell";
import { SignupGuard } from "@/features/auth/components/signupGuard";
import { ItemEditorProvider } from "@/features/itemMaster/components/itemEditorProvider";
import { ItemMasterScreen } from "@/features/itemMaster/components/itemMasterScreen";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: `${ITEM_TEXT.pageTitle} · ${APP_NAME}` };

export default function ItemMasterPage() {
  return (
    <SignupGuard page="inventory">
      <AppShell active="Inventory Management">
        <ItemEditorProvider>
          <ItemMasterScreen />
        </ItemEditorProvider>
      </AppShell>
    </SignupGuard>
  );
}

import type { Metadata } from "next";
import { AppShell } from "@/components/layout/appShell";
import { DashboardFilterProvider } from "@/features/dashboard/components/dashboardFilterProvider";
import { BranchLedger } from "@/features/dashboard/components/branchLedger";
import { ExpiringBatches } from "@/features/dashboard/components/expiringBatches";
import { ItcAlert } from "@/features/dashboard/components/itcAlert";
import { KpiStrip } from "@/features/dashboard/components/kpiStrip";
import { OperationsBar } from "@/features/dashboard/components/operationsBar";
import { QuickActions } from "@/features/dashboard/components/quickActions";
import { SalesLedger } from "@/features/dashboard/components/salesLedger";
import { StockWarnings } from "@/features/dashboard/components/stockWarnings";
import { SignupGuard } from "@/features/auth/components/signupGuard";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: `Dashboard · ${APP_NAME}` };

export default function DashboardPage() {
  return (
    <SignupGuard page="dashboard">
      <AppShell>
        <DashboardFilterProvider>
          <OperationsBar />
          <ItcAlert />
          <KpiStrip />
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
            <div className="flex min-w-0 flex-col gap-4">
              <BranchLedger />
              <SalesLedger />
            </div>
            <div className="flex flex-col gap-4">
              <StockWarnings />
              <ExpiringBatches />
              <QuickActions />
            </div>
          </div>
        </DashboardFilterProvider>
      </AppShell>
    </SignupGuard>
  );
}

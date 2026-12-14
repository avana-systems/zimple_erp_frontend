import { ShieldCheck } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { cn } from "@/lib/utils/cn";
import type { CustomerDetail } from "@/services/customerService";
import { CreditStat } from "./creditStat";

const STATUS_CLASS: Record<CustomerDetail["credit_health"]["status"], string> = {
  healthy: "text-success",
  warning: "text-caution",
  overdue: "text-destructive",
  over_limit: "text-destructive",
  credit_disabled: "text-muted-foreground",
};

/** "Live Credit Health Snapshot": outstanding, available, utilization with status, overdue invoices, and the usage bar. */
export function CreditHealthSnapshot({ customer }: { customer: CustomerDetail }) {
  const health = customer.credit_health;
  const pct = health.utilization_pct ?? 0;

  return (
    <div className="flex flex-col gap-3 rounded-lg bg-secondary p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-2xs font-semibold text-foreground">
          <ShieldCheck aria-hidden className="size-3.5 text-primary" />
          {CUSTOMER_TEXT.healthTitle}
        </span>
        {customer.credit_account && <span className="text-3xs font-semibold text-muted-foreground">{CUSTOMER_TEXT.healthSync(customer.credit_account.accounts_master_code)}</span>}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <CreditStat label={CUSTOMER_TEXT.currentOutstanding} value={formatAmount(health.current_outstanding)} className="text-primary" />
        <CreditStat label={CUSTOMER_TEXT.availableCredit} value={health.available_credit === null ? "—" : formatAmount(health.available_credit)} className="text-success" />
        <CreditStat
          label={CUSTOMER_TEXT.utilization}
          value={health.utilization_pct === null ? "—" : `${health.utilization_pct}%`}
          note={<span className={STATUS_CLASS[health.status]}>{CUSTOMER_TEXT.healthStatus[health.status]}</span>}
          className="text-foreground"
        />
        <CreditStat
          label={CUSTOMER_TEXT.overdueInvoices}
          value={CUSTOMER_TEXT.overdueCount(health.overdue_invoices)}
          note={health.overdue_invoices ? formatAmount(health.overdue_amount) : undefined}
          className={health.overdue_invoices ? "text-destructive" : "text-success"}
        />
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-label={CUSTOMER_TEXT.utilization} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={cn("h-full rounded-full", pct >= 80 ? "bg-destructive" : "bg-primary")} style={{ width: `${Math.min(100, pct)}%` }} />
      </div>
    </div>
  );
}

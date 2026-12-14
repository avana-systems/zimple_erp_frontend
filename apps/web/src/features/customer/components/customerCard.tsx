import { ChevronRight, Phone, Warehouse } from "lucide-react";
import { CUSTOMER_CREDIT_WARN_PCT, CUSTOMER_TEXT, formatINR, formatInrCompact } from "@zimple/shared";
import { Pill, type Tone } from "@/components/layout/pill";
import { cn } from "@/lib/utils/cn";
import type { CustomerListItem, CustomerType } from "@/services/customerService";
import { formatCustomerCode } from "../lib/formatCustomerCode";
import { formatLocationCode } from "../lib/formatLocationCode";
import { formatPhone } from "../lib/formatPhone";

const TYPE_LABEL: Record<CustomerType, string> = { b2b_wholesale: "B2B Wholesale", b2c_retail: "B2C Retail", institutional: "Institutional" };
const TYPE_TONE: Record<CustomerType, Tone> = { b2b_wholesale: "mint", b2c_retail: "soft", institutional: "indigo" };
const TIER_TONE: Record<string, Tone> = { gold: "caution", platinum: "indigo", vip: "mint", enterprise: "caution" };

type CustomerCardProps = { customer: CustomerListItem; selected: boolean; onSelect: () => void };

/** One directory card: code, type and tier badges, name, phone, outstanding vs limit (or credit disabled), origin location. */
export function CustomerCard({ customer, selected, onSelect }: CustomerCardProps) {
  const outstanding = Number(customer.outstanding);
  const limit = Number(customer.customer_credit_limit ?? 0);
  const pct = limit > 0 ? Math.min(100, (outstanding / limit) * 100) : 0;
  const showTier = customer.customer_tier !== "standard";

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "flex w-full flex-col gap-1.5 rounded-lg border p-3 text-left transition-colors",
        selected ? "border-primary bg-muted/60 ring-1 ring-primary" : "border-border bg-white hover:border-primary/50",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="flex flex-wrap items-center gap-1">
          <Pill tone={selected ? "indigo" : "soft"}>{formatCustomerCode(customer.customer_master_code)}</Pill>
          <Pill tone={TYPE_TONE[customer.customer_type]}>{TYPE_LABEL[customer.customer_type]}</Pill>
          {showTier && <Pill tone={TIER_TONE[customer.customer_tier] ?? "soft"} className="capitalize">{customer.customer_tier}</Pill>}
        </span>
        {selected && <Pill tone="indigo" className="shrink-0 bg-primary text-white">{CUSTOMER_TEXT.editMode}</Pill>}
      </div>
      <span className="text-sm leading-5 font-semibold text-foreground">{customer.customer_name}</span>
      {customer.customer_phone && (
        <span className="flex items-center gap-1 text-3xs text-muted-foreground">
          <Phone aria-hidden className="size-3" />
          {formatPhone(customer.customer_phone)}
        </span>
      )}
      {customer.customer_allow_credit ? (
        <div className="flex flex-col gap-1 rounded-md bg-secondary px-2 py-1.5">
          <span className="flex items-center justify-between text-3xs">
            <span className="text-muted-foreground">{limit > 0 ? CUSTOMER_TEXT.outstandingLimit : CUSTOMER_TEXT.outstanding}</span>
            <span className={cn("font-semibold", pct >= CUSTOMER_CREDIT_WARN_PCT ? "text-destructive" : "text-foreground")}>
              {formatINR(outstanding)}
              {limit > 0 && <span className="font-normal text-muted-foreground"> / {formatInrCompact(limit).replace("₹", "")}</span>}
            </span>
          </span>
          {limit > 0 && (
            <span className="h-1 overflow-hidden rounded-full bg-border">
              <span className={cn("block h-full rounded-full", pct >= CUSTOMER_CREDIT_WARN_PCT ? "bg-destructive" : "bg-primary")} style={{ width: `${pct}%` }} />
            </span>
          )}
        </div>
      ) : (
        <span className="flex items-center gap-1 text-3xs text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground" />
          {CUSTOMER_TEXT.creditDisabled}
        </span>
      )}
      {customer.location_name && (
        <span className="flex items-center justify-between gap-1 text-3xs font-medium text-foreground">
          <span className="flex items-center gap-1">
            <Warehouse aria-hidden className="size-3 text-primary" />
            {customer.location_name}
            {customer.location_master_code !== null && ` (${formatLocationCode(customer.location_master_code)})`}
          </span>
          {selected && <ChevronRight aria-hidden className="size-3 text-primary" />}
        </span>
      )}
    </button>
  );
}

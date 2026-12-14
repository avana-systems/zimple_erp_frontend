"use client";

import { CalendarDays, Network } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { LabeledField } from "@/components/form/labeledField";
import { PosInput } from "@/features/pos/components/posInput";
import { cn } from "@/lib/utils/cn";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { useCustomerOptions } from "../hooks/useCustomerOptions";
import { CreditHealthSnapshot } from "./creditHealthSnapshot";
import { CustomerSection } from "./customerSection";

/** 04 Credit Management, Ledger & Account ID: allow credit, the Sundry Debtors ledger, limit, terms and the live health snapshot. */
export function CreditSection() {
  const { state, dispatch, customer } = useCustomerEditor();
  const form = state.form;
  const presets = useCustomerOptions().data?.credit_period_presets ?? [];
  const days = Number(form.customer_credit_days);
  const periods = presets.some((p) => p.value === days) ? presets : [...presets, { value: days, label: `${days} Days` }];
  const on = form.customer_allow_credit;

  const toggle = (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => dispatch({ type: "patch", patch: { customer_allow_credit: !on } })}
      className={cn("flex items-center gap-1.5 rounded-full px-2 py-0.5", on ? "bg-mint/50" : "bg-secondary")}
    >
      <span className="text-muted-foreground">{CUSTOMER_TEXT.allowCredit}</span>
      <span aria-hidden className={cn("size-1.5 rounded-full", on ? "bg-success" : "bg-muted-foreground")} />
      <span className={on ? "text-success" : "text-muted-foreground"}>{on ? CUSTOMER_TEXT.creditActive : CUSTOMER_TEXT.creditOff}</span>
    </button>
  );

  return (
    <CustomerSection number="04" title={CUSTOMER_TEXT.sectionCredit} aside={toggle}>
      <div className="grid gap-4 md:grid-cols-3">
        <LabeledField htmlFor="customer-ledger" label={CUSTOMER_TEXT.creditAccount} required={on} hint={CUSTOMER_TEXT.creditAccountHint}>
          <div className="relative">
            <PosInput
              id="customer-ledger"
              readOnly
              value={customer?.credit_account ? `${customer.credit_account.accounts_master_code} · ${customer.credit_account.acc_name}` : CUSTOMER_TEXT.creditAccountPending}
              className="h-10 bg-secondary pr-8 font-semibold"
            />
            <Network aria-hidden className="absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          </div>
        </LabeledField>
        <LabeledField htmlFor="customer-limit" label={CUSTOMER_TEXT.creditLimit} required={on} hint={CUSTOMER_TEXT.creditLimitHint}>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm font-semibold text-foreground">₹</span>
            <PosInput
              id="customer-limit"
              type="number"
              min={0}
              step="0.01"
              disabled={!on}
              value={form.customer_credit_limit}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_credit_limit: e.target.value } })}
              className="h-10 bg-secondary pl-7 text-sm font-semibold"
            />
          </div>
        </LabeledField>
        <LabeledField htmlFor="customer-terms" label={CUSTOMER_TEXT.creditPeriod} hint={CUSTOMER_TEXT.creditPeriodHint}>
          <div className="relative">
            <select
              id="customer-terms"
              value={form.customer_credit_days}
              disabled={!on}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_credit_days: e.target.value } })}
              className="h-10 w-full appearance-none rounded-lg border border-border bg-secondary pr-8 pl-3 text-xs text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:text-muted-foreground"
            >
              {periods.map((p) => (
                <option key={p.value} value={String(p.value)}>
                  {p.label}
                </option>
              ))}
            </select>
            <CalendarDays aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          </div>
        </LabeledField>
      </div>
      {customer && <CreditHealthSnapshot customer={customer} />}
    </CustomerSection>
  );
}

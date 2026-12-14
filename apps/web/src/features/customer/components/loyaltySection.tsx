"use client";

import { Award } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { LabeledField } from "@/components/form/labeledField";
import { PosInput } from "@/features/pos/components/posInput";
import { formatAmount } from "@/features/pos/lib/formatAmount";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { useCustomerLoyalty } from "../hooks/useCustomerLoyalty";
import { useCustomerOptions } from "../hooks/useCustomerOptions";
import { CustomerSection } from "./customerSection";

/** 05 Personal Milestones & Loyalty: birthday, anniversary, tier with the points balance and its rupee value. */
export function LoyaltySection() {
  const { state, dispatch, customer } = useCustomerEditor();
  const form = state.form;
  const tiers = useCustomerOptions().data?.customer_tiers ?? [];
  const loyalty = useCustomerLoyalty(customer?.id ?? null).data;

  return (
    <CustomerSection number="05" title={CUSTOMER_TEXT.sectionLoyalty} aside={CUSTOMER_TEXT.sectionLoyaltyHint}>
      <div className="grid gap-4 md:grid-cols-3">
        <LabeledField htmlFor="customer-dob" label={CUSTOMER_TEXT.birthdate} hint={CUSTOMER_TEXT.birthdateHint}>
          <PosInput id="customer-dob" type="date" value={form.customer_birthdate} onChange={(e) => dispatch({ type: "patch", patch: { customer_birthdate: e.target.value } })} className="h-10 bg-secondary" />
        </LabeledField>
        <LabeledField htmlFor="customer-anniversary" label={CUSTOMER_TEXT.anniversary} hint={CUSTOMER_TEXT.anniversaryHint}>
          <PosInput
            id="customer-anniversary"
            type="date"
            value={form.customer_anniversary}
            onChange={(e) => dispatch({ type: "patch", patch: { customer_anniversary: e.target.value } })}
            className="h-10 bg-secondary"
          />
        </LabeledField>
        <LabeledField
          htmlFor="customer-tier"
          label={CUSTOMER_TEXT.tier}
          hint={loyalty ? CUSTOMER_TEXT.pointsValue(formatAmount(loyalty.value)) : CUSTOMER_TEXT.pointsNew}
        >
          <div className="relative">
            <Award aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-caution" />
            <select
              id="customer-tier"
              value={form.customer_tier}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_tier: e.target.value } })}
              className="h-10 w-full appearance-none rounded-lg border border-border bg-secondary pr-24 pl-8 text-xs font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {tiers.map((tier) => (
                <option key={tier.value} value={tier.value}>
                  {CUSTOMER_TEXT.member(tier.label)}
                </option>
              ))}
            </select>
            {loyalty && (
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-3xs font-bold text-caution">
                {CUSTOMER_TEXT.points(loyalty.points.toLocaleString("en-IN"))}
              </span>
            )}
          </div>
        </LabeledField>
      </div>
    </CustomerSection>
  );
}

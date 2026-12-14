"use client";

import { AtSign, Send } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { Checkbox } from "@/components/form/checkbox";
import { LabeledField } from "@/components/form/labeledField";
import { PosInput } from "@/features/pos/components/posInput";
import { cn } from "@/lib/utils/cn";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { CustomerSection } from "./customerSection";
import { PhoneInput } from "./phoneInput";

/** 02 Communication & Contact Channels: phone, WhatsApp (same as phone, E-Bill Auto) and email. */
export function ContactSection() {
  const { state, dispatch } = useCustomerEditor();
  const form = state.form;
  const whatsapp = form.customer_is_whatsapp_same ? form.customer_phone : form.customer_whatsapp;

  return (
    <CustomerSection number="02" title={CUSTOMER_TEXT.sectionContact} aside={CUSTOMER_TEXT.sectionContactHint}>
      <div className="grid gap-4 md:grid-cols-3">
        <LabeledField htmlFor="customer-phone" label={CUSTOMER_TEXT.phone} required hint={CUSTOMER_TEXT.phoneHint}>
          <PhoneInput id="customer-phone" value={form.customer_phone} onChange={(digits) => dispatch({ type: "patch", patch: { customer_phone: digits } })} />
        </LabeledField>
        <LabeledField
          htmlFor="customer-whatsapp"
          label={CUSTOMER_TEXT.whatsapp}
          required
          hint={CUSTOMER_TEXT.whatsappHint}
          aside={
            <label className="flex cursor-pointer items-center gap-1 text-3xs font-medium text-primary">
              <Checkbox
                checked={form.customer_is_whatsapp_same}
                onChange={(e) => dispatch({ type: "patch", patch: { customer_is_whatsapp_same: e.target.checked, customer_whatsapp: e.target.checked ? "" : form.customer_phone } })}
                className="size-3.5"
              />
              {CUSTOMER_TEXT.sameAsPhone}
            </label>
          }
        >
          <div className="relative">
            <PhoneInput
              id="customer-whatsapp"
              value={whatsapp}
              disabled={form.customer_is_whatsapp_same}
              onChange={(digits) => dispatch({ type: "patch", patch: { customer_whatsapp: digits } })}
              className="pr-24"
            />
            <button
              type="button"
              aria-pressed={form.customer_ebill_auto}
              onClick={() => dispatch({ type: "patch", patch: { customer_ebill_auto: !form.customer_ebill_auto } })}
              className={cn(
                "absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1 rounded px-1.5 py-0.5 text-3xs font-semibold",
                form.customer_ebill_auto ? "bg-mint text-mint-foreground" : "bg-white text-muted-foreground",
              )}
            >
              <Send aria-hidden className="size-2.5" />
              {CUSTOMER_TEXT.ebillAuto}
            </button>
          </div>
        </LabeledField>
        <LabeledField htmlFor="customer-email" label={CUSTOMER_TEXT.email} hint={CUSTOMER_TEXT.emailHint}>
          <div className="relative">
            <AtSign aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <PosInput
              id="customer-email"
              type="email"
              value={form.customer_email}
              onChange={(e) => dispatch({ type: "patch", patch: { customer_email: e.target.value } })}
              className="h-10 bg-secondary pl-8"
            />
          </div>
        </LabeledField>
      </div>
    </CustomerSection>
  );
}

"use client";

import { useState } from "react";
import { POS_PHONE_DIGITS, POS_TEXT } from "@zimple/shared";
import { toApiError } from "@/services/toApiError";
import { useQuickAddCustomer } from "../hooks/useQuickAddCustomer";
import { PosFieldLabel } from "./posFieldLabel";
import { PosInput } from "./posInput";

/** Mobile number and name for a new customer; saving puts them on the bill. */
export function NewCustomerForm({ onCancel }: { onCancel: () => void }) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const quickAdd = useQuickAddCustomer();
  const valid = phone.length === POS_PHONE_DIGITS && !!name.trim();

  return (
    <form
      className="flex flex-col gap-2.5"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) quickAdd.mutate({ customer_name: name.trim(), customer_phone: phone });
      }}
    >
      <div className="flex flex-col gap-1">
        <PosFieldLabel htmlFor="pos-new-phone">{POS_TEXT.mobileLabel}</PosFieldLabel>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs text-muted-foreground">+91</span>
          <PosInput
            id="pos-new-phone"
            autoFocus
            inputMode="numeric"
            autoComplete="off"
            placeholder={POS_TEXT.mobilePlaceholder}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, POS_PHONE_DIGITS))}
            className="pl-10 font-semibold"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <PosFieldLabel htmlFor="pos-new-name">{POS_TEXT.customerName}</PosFieldLabel>
        <PosInput id="pos-new-name" placeholder={POS_TEXT.customerNamePlaceholder} value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      {quickAdd.error && <p role="alert" className="text-2xs text-destructive">{toApiError(quickAdd.error).message}</p>}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={onCancel} className="rounded-md bg-secondary px-2.5 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted">
          {POS_TEXT.cancel}
        </button>
        <button type="submit" disabled={!valid || quickAdd.isPending} className="rounded-md bg-primary px-2.5 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-50">
          {POS_TEXT.addCustomer}
        </button>
      </div>
    </form>
  );
}

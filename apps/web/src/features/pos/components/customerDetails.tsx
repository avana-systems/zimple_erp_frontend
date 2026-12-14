import { BadgeCheck, CircleCheck, X } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import type { BillCustomer } from "../lib/posTypes";
import { PosFieldLabel } from "./posFieldLabel";

const FIELD = "flex min-h-9 items-center rounded-lg border border-border bg-white px-3 text-xs text-foreground";

/** The customer on the bill: mobile number (with a remove button), name, and billing address. */
export function CustomerDetails({ customer, onRemove }: { customer: BillCustomer; onRemove: () => void }) {
  return (
    <>
      <div className="flex flex-col gap-1">
        <PosFieldLabel>{POS_TEXT.mobileLabel}</PosFieldLabel>
        <div className={`${FIELD} justify-between gap-2 font-semibold`}>
          <span>{customer.phone ? `+91 ${customer.phone}` : POS_TEXT.addressPlaceholder}</span>
          <span className="flex items-center gap-1">
            <CircleCheck aria-hidden className="size-4 text-success" />
            <button type="button" aria-label={POS_TEXT.removeCustomer} onClick={onRemove} className="rounded p-0.5 text-muted-foreground hover:bg-danger-soft hover:text-danger-strong">
              <X aria-hidden className="size-3.5" />
            </button>
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <PosFieldLabel>{POS_TEXT.customerName}</PosFieldLabel>
        <p className={FIELD}>{customer.name}</p>
      </div>
      <div className="flex flex-col gap-1">
        <PosFieldLabel
          aside={
            customer.gstin && (
              <span className="flex items-center gap-0.5 text-3xs font-semibold text-primary">
                <BadgeCheck aria-hidden className="size-3" />
                {POS_TEXT.b2bGstin}: {customer.gstin}
              </span>
            )
          }
        >
          {POS_TEXT.address}
        </PosFieldLabel>
        <p className={`${FIELD} min-h-14 items-start py-2`}>{customer.address ?? POS_TEXT.addressPlaceholder}</p>
      </div>
    </>
  );
}

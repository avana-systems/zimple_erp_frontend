import type { SetupBusinessInput } from "@zimple/shared";
import { FormCheckbox } from "@/components/form/formCheckbox";
import { SETUP_BUSINESS_TEXT } from "@/lib/constants";

/** Opt-in for automatic e-invoices and e-way bills through the government NIC API. */
export function EInvoicingCheckbox() {
  return (
    <FormCheckbox<SetupBusinessInput> name="eInvoicing" className="pt-1">
      <span className="text-xs leading-[16.5px] text-slate-600">
        {SETUP_BUSINESS_TEXT.eInvoicingIntro}{" "}
        <strong className="font-bold">{SETUP_BUSINESS_TEXT.eInvoicingHighlight}</strong>{" "}
        {SETUP_BUSINESS_TEXT.eInvoicingOutro}
      </span>
    </FormCheckbox>
  );
}

import { formatRupees, POS_TEXT, toPaise } from "@zimple/shared";
import type { BillPayment } from "../lib/billPayment";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";
import { PosFieldLabel } from "./posFieldLabel";
import { PosInput } from "./posInput";

type TenderFieldsProps = { payment: BillPayment; payablePaise: number; onChange: (payment: BillPayment) => void };

/** Cash: amount handed over and change due. UPI / card: optional reference. Khata: a note. */
export function TenderFields({ payment, payablePaise, onChange }: TenderFieldsProps) {
  if (payment.type === "credit") return <p className="rounded-lg bg-secondary px-3 py-2 text-2xs text-muted-foreground">{POS_TEXT.khataBalance}</p>;

  if (payment.type !== "cash") {
    return (
      <div className="flex flex-col gap-1">
        <PosFieldLabel htmlFor={POS_ELEMENT_IDS.tender}>{POS_TEXT.reference}</PosFieldLabel>
        <PosInput id={POS_ELEMENT_IDS.tender} value={payment.reference} maxLength={50} onChange={(e) => onChange({ ...payment, reference: e.target.value })} />
      </div>
    );
  }

  const change = Math.max(0, payment.tenderedPaise - payablePaise);
  return (
    <div className="grid grid-cols-2 gap-2 rounded-lg bg-secondary p-2">
      <div className="flex flex-col gap-1">
        <PosFieldLabel htmlFor={POS_ELEMENT_IDS.tender}>{POS_TEXT.tendered}</PosFieldLabel>
        <PosInput
          id={POS_ELEMENT_IDS.tender}
          inputMode="decimal"
          placeholder="0.00"
          value={payment.tenderedPaise ? payment.tenderedPaise / 100 : ""}
          onChange={(e) => onChange({ ...payment, tenderedPaise: toPaise(e.target.value.replace(/[^\d.]/g, "")) })}
          onFocus={(e) => e.target.select()}
          className="font-bold"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-2xs font-medium text-primary">{POS_TEXT.changeDue}</span>
        <output className="flex h-9 items-center rounded-lg bg-mint/50 px-3 text-xs font-bold text-mint-foreground">{formatRupees(change)}</output>
      </div>
    </div>
  );
}

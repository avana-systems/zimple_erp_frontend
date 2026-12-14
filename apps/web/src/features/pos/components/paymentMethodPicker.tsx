import { Banknote, BookUser, CreditCard, QrCode } from "lucide-react";
import { POS_PAYMENT_METHODS, POS_TEXT, type PosPaymentType } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";

const ICONS: Record<PosPaymentType, typeof Banknote> = { cash: Banknote, upi: QrCode, card: CreditCard, credit: BookUser };

/** Cash / UPI / Card / Khata selector. */
export function PaymentMethodPicker({ value, onChange }: { value: PosPaymentType; onChange: (type: PosPaymentType) => void }) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-2xs font-medium text-muted-foreground">{POS_TEXT.paymentMethod}</legend>
      <div className="grid grid-cols-4 gap-1 rounded-lg bg-secondary p-1">
        {POS_PAYMENT_METHODS.map((method) => {
          const Icon = ICONS[method.type];
          const selected = method.type === value;
          return (
            <button
              key={method.type}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(method.type)}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-md px-1 py-1.5 text-3xs",
                selected ? "bg-white font-bold text-primary shadow-card" : "font-medium text-muted-foreground hover:bg-white/60",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {method.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

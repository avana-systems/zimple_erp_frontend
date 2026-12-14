import { formatRupees, PURCHASE_TEXT } from "@zimple/shared";

/** NET INVOICED PAYABLE with the INR tag and how many items are inwarded. */
export function NetInvoicedCard({ netPaise, items }: { netPaise: number; items: number }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-muted px-3 py-3">
      <div className="flex items-center justify-between">
        <span className="text-2xs font-bold text-foreground">{PURCHASE_TEXT.netPayable}</span>
        <span className="rounded bg-white px-1.5 py-0.5 text-3xs font-bold text-foreground">{PURCHASE_TEXT.currency}</span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <output aria-live="polite" className="font-heading text-[28px] leading-8 font-bold text-primary-strong">
          {formatRupees(netPaise)}
        </output>
        <span className="text-3xs text-muted-foreground">{PURCHASE_TEXT.itemsInwarded(items)}</span>
      </div>
    </div>
  );
}

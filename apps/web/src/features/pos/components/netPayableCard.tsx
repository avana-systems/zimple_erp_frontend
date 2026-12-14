import { formatRupees, POS_TEXT } from "@zimple/shared";

/** The big "Net amount payable" figure. */
export function NetPayableCard({ payablePaise }: { payablePaise: number }) {
  return (
    <div className="flex items-end justify-between gap-2 rounded-xl bg-muted px-3 py-4">
      <span className="text-3xs leading-4 font-bold text-foreground">
        {POS_TEXT.netPayable}
        <span className="block font-semibold text-primary">{POS_TEXT.inclusiveGst}</span>
      </span>
      <output aria-live="polite" className="font-heading text-[28px] leading-8 font-bold text-primary">
        {formatRupees(payablePaise)}
      </output>
    </div>
  );
}

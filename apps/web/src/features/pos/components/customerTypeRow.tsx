import { POS_TEXT } from "@zimple/shared";

/** "CUSTOMER TYPE / Walk-in Customer" strip at the bottom of the customer panel. */
export function CustomerTypeRow({ type }: { type: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg bg-secondary px-2.5 py-2">
      <span className="text-3xs font-medium tracking-wide text-muted-foreground uppercase">{POS_TEXT.customerType}</span>
      <span className="text-xs font-semibold text-foreground">{type}</span>
    </div>
  );
}

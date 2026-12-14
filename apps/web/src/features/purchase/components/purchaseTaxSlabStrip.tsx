import { ArrowLeftRight } from "lucide-react";
import { formatRupees, PURCHASE_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { formatQty } from "@/features/pos/lib/formatQty";
import type { TaxSlab } from "@/services/purchaseService";
import type { PurchaseLink } from "../lib/purchaseTypes";
import { toSlabRows } from "../lib/toSlabRows";

type PurchaseTaxSlabStripProps = { slabs: TaxSlab[] | undefined; link: PurchaseLink | null; hasLines: boolean };

/** TAX SLABS: taxable value per GST rate, and on the right the PO / GRN linkage status. */
export function PurchaseTaxSlabStrip({ slabs, link, hasLines }: PurchaseTaxSlabStripProps) {
  const status = link
    ? PURCHASE_TEXT.linkedTo(link.kind === "challan" ? PURCHASE_TEXT.grn : PURCHASE_TEXT.po, link.number)
    : hasLines
      ? PURCHASE_TEXT.manualEntry
      : PURCHASE_TEXT.awaitingLinkage;

  return (
    <Panel className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
      <div className="flex flex-wrap items-center gap-2 text-2xs">
        <span className="font-semibold text-foreground">{PURCHASE_TEXT.taxSlabs}:</span>
        {toSlabRows(slabs).map(({ rate, taxablePaise }) => (
          <span key={rate} className="rounded-md bg-muted px-2 py-1 text-primary-strong">
            {formatQty(rate)}% ({rate === 0 ? PURCHASE_TEXT.slabNil : PURCHASE_TEXT.slabGst}): <span className="font-bold">{formatRupees(taxablePaise)}</span>
          </span>
        ))}
      </div>
      <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-2xs font-medium text-primary-strong">
        <ArrowLeftRight aria-hidden className="size-3" />
        {status}
      </span>
    </Panel>
  );
}

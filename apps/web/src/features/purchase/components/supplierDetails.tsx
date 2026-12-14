import { BadgeCheck, X } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import type { SupplierPanel } from "@/services/purchaseService";

/** The supplier on the bill: name, tier, GSTIN and address, with a remove button. */
export function SupplierDetails({ supplier, onRemove }: { supplier: SupplierPanel; onRemove: () => void }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border border-border px-3 py-2.5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold text-foreground">{supplier.acc_name}</p>
        <button type="button" aria-label={PURCHASE_TEXT.removeSupplier} onClick={onRemove} className="rounded p-0.5 text-muted-foreground hover:bg-danger-soft hover:text-danger-strong">
          <X aria-hidden className="size-3.5" />
        </button>
      </div>
      {supplier.acc_supplier_tier && <p className="text-3xs font-semibold text-primary">{supplier.acc_supplier_tier}</p>}
      {supplier.acc_gstin && (
        <p className="flex items-center gap-1 text-3xs text-foreground">
          <BadgeCheck aria-hidden className="size-3 text-success" />
          {PURCHASE_TEXT.gstin}: <span className="font-semibold">{supplier.acc_gstin}</span>
        </p>
      )}
      {supplier.address && <p className="text-3xs leading-4 text-muted-foreground">{supplier.address}</p>}
    </div>
  );
}

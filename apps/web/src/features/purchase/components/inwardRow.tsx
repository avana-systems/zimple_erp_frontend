import { Trash2 } from "lucide-react";
import { formatRupees, PURCHASE_TEXT } from "@zimple/shared";
import { formatQty } from "@/features/pos/lib/formatQty";
import { PURCHASE_ELEMENT_IDS } from "../lib/purchaseElementIds";
import type { PurchaseLine, PurchaseLineField } from "../lib/purchaseTypes";
import { GridInput } from "./gridInput";

type InwardRowProps = {
  index: number;
  line: PurchaseLine;
  totalPaise: number;
  onChange: (field: PurchaseLineField, value: string) => void;
  onRemove: () => void;
};

const CELL = "px-1.5 py-1.5 align-top";

/** One inward line: item details, editable batch / expiry, qty, MRP, rate and disc %, GST and the net total. */
export function InwardRow({ index, line, totalPaise, onChange, onRemove }: InwardRowProps) {
  const field = (name: PurchaseLineField) => ({ value: line[name], onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(name, e.target.value) });
  const gst = Number.parseFloat(line.gst_rate) || 0;

  return (
    <tr className="border-b border-border last:border-0">
      <td className={`${CELL} text-2xs text-muted-foreground`}>{index + 1}</td>
      <td className={`${CELL} text-2xs text-foreground`}>{line.item_barcode || "—"}</td>
      <td className={CELL}>
        <p className="text-xs font-semibold text-foreground">{line.item_name}</p>
        {line.item_category_name && <p className="text-3xs text-muted-foreground">{line.item_category_name}</p>}
      </td>
      <td className={`${CELL} text-2xs text-foreground`}>{line.item_hsn || "—"}</td>
      <td className={`${CELL} w-28`}>
        <div className="flex flex-col gap-1">
          <GridInput aria-label={PURCHASE_TEXT.batchPlaceholder} placeholder={PURCHASE_TEXT.batchPlaceholder} maxLength={40} aria-invalid={line.item_is_batch_tracked && !line.batch_no.trim()} {...field("batch_no")} />
          <GridInput aria-label={PURCHASE_TEXT.expiryLabel} type="date" aria-invalid={line.item_is_expiry_tracked && !line.expiry_date} {...field("expiry_date")} />
        </div>
      </td>
      <td className={`${CELL} w-20`}>
        <GridInput
          id={`${PURCHASE_ELEMENT_IDS.qtyPrefix}${line.key}`}
          aria-label={PURCHASE_TEXT.quantity}
          inputMode="decimal"
          className="text-right"
          // F4 lands here: select the quantity so typing replaces it.
          onFocus={(e) => e.target.select()}
          {...field("item_child_qty")}
        />
        {line.item_unit_name && <p className="mt-0.5 text-right text-3xs text-muted-foreground">{line.item_unit_name}</p>}
        {(Number.parseFloat(line.item_child_free_qty) || 0) > 0 && (
          <p className="text-right text-3xs font-semibold text-success">+{formatQty(Number.parseFloat(line.item_child_free_qty))} free</p>
        )}
      </td>
      <td className={`${CELL} w-20`}>
        <GridInput aria-label={PURCHASE_TEXT.mrp} inputMode="decimal" className="text-right" {...field("item_child_mrp")} />
      </td>
      <td className={`${CELL} w-20`}>
        <GridInput
          aria-label={PURCHASE_TEXT.purchaseRate}
          aria-invalid={!line.item_child_purchase_rate.trim()}
          inputMode="decimal"
          className="text-right"
          {...field("item_child_purchase_rate")}
        />
      </td>
      <td className={`${CELL} w-16`}>
        <GridInput
          id={`${PURCHASE_ELEMENT_IDS.discountPrefix}${line.key}`}
          aria-label={PURCHASE_TEXT.discountPct}
          inputMode="decimal"
          className="text-right"
          {...field("discount_pct")}
        />
      </td>
      <td className={`${CELL} text-center text-2xs font-semibold text-foreground`}>{formatQty(gst)}%</td>
      <td className={`${CELL} text-right text-xs font-bold text-foreground`}>{formatRupees(totalPaise)}</td>
      <td className={CELL}>
        <button type="button" aria-label={PURCHASE_TEXT.removeLine} onClick={onRemove} className="rounded p-1 text-muted-foreground hover:bg-danger-soft hover:text-danger-strong">
          <Trash2 aria-hidden className="size-3.5" />
        </button>
      </td>
    </tr>
  );
}

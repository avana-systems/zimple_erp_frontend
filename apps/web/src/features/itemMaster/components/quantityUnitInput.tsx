import { ITEM_TEXT } from "@zimple/shared";
import { PosInput } from "@/features/pos/components/posInput";
import { FormSelect } from "@/components/form/formSelect";

type QuantityUnitInputProps = {
  id: string;
  qty: string;
  unitId: string;
  units: { value: string; label: string }[];
  onQty: (qty: string) => void;
  onUnit: (unitId: string) => void;
};

/** A number with its unit beside it ("1" + "LTR", "15" + "BOX"). */
export function QuantityUnitInput({ id, qty, unitId, units, onQty, onUnit }: QuantityUnitInputProps) {
  return (
    <div className="flex gap-1.5">
      <PosInput id={id} inputMode="decimal" value={qty} onChange={(e) => onQty(e.target.value.replace(/[^\d.]/g, ""))} className="min-w-0 flex-1" />
      <FormSelect aria-label={ITEM_TEXT.unitOf} options={units} placeholder={ITEM_TEXT.unitOf} value={unitId} onChange={(e) => onUnit(e.target.value)} className="w-28" />
    </div>
  );
}

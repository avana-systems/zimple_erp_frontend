"use client";

import { ScanBarcode } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Pill } from "@/components/layout/pill";
import { PosInput } from "@/features/pos/components/posInput";
import { useBarcodeCheck } from "../hooks/useBarcodeCheck";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";

/** EAN / UPC barcode, checked as typed or scanned: GS1 check digit and whether another item already has it. */
export function BarcodeField() {
  const { state, dispatch } = useItemEditor();
  const check = useBarcodeCheck(state.form.barcode, state.selectedId).data;
  const problem = check?.in_use ? ITEM_TEXT.barcodeInUse(check.used_by?.item_name ?? "") : check?.check_digit_valid === false ? ITEM_TEXT.barcodeBadCheckDigit : null;
  const note = problem ?? (check?.check_digit_valid ? ITEM_TEXT.barcodeValid(check.symbology.toUpperCase()) : ITEM_TEXT.barcodeHint);

  return (
    <LabeledField
      htmlFor="itemBarcode"
      label={ITEM_TEXT.barcode}
      aside={
        <Pill tone="mint">
          <ScanBarcode aria-hidden className="size-3" />
          {ITEM_TEXT.barcodeReady}
        </Pill>
      }
      hint={<span className={problem ? "text-destructive" : check?.check_digit_valid ? "text-success" : undefined}>{note}</span>}
    >
      <PosInput
        id="itemBarcode"
        value={state.form.barcode}
        onChange={(e) => dispatch({ type: "patch", patch: { barcode: e.target.value.trim() } })}
        aria-invalid={!!problem}
        inputMode="numeric"
        autoComplete="off"
        className="font-mono"
        maxLength={64}
      />
    </LabeledField>
  );
}

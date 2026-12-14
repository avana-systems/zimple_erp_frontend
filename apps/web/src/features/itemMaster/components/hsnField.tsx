"use client";

import { useEffect, useState } from "react";
import { BadgeCheck } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Pill } from "@/components/layout/pill";
import { PosInput } from "@/features/pos/components/posInput";
import { useHsnVerify } from "../hooks/useHsnVerify";
import { useItemEditor } from "../hooks/useItemEditor";
import { LabeledField } from "@/components/form/labeledField";

/**
 * HSN Code with "Verify": checks the code against the tariff chapters; a valid code shows "HSN 1512 Validated" and,
 * when the GST slab is still empty, fills it from the HSN master.
 */
export function HsnField() {
  const { state, dispatch } = useItemEditor();
  const hsn = state.form.item_hsn;
  const taxId = state.form.item_tax_master_id;
  // The code the user asked to verify; a saved item's own code is verified on load.
  const [asked, setAsked] = useState<string | null>(null);
  const code = asked === hsn || (hsn && hsn === state.saved.item_hsn) ? hsn : "";
  const verify = useHsnVerify(code);
  const result = verify.data;
  const suggestedSlab = asked === hsn && result?.valid ? result.master?.item_tax_master_id : null;

  // A verified code fills an empty GST slab from the HSN master.
  useEffect(() => {
    if (suggestedSlab && !taxId) dispatch({ type: "patch", patch: { item_tax_master_id: suggestedSlab } });
  }, [suggestedSlab, taxId, dispatch]);

  const onVerify = () => setAsked(hsn);

  return (
    <LabeledField
      htmlFor="itemHsn"
      label={ITEM_TEXT.hsnCode}
      required
      aside={
        result?.valid && (
          <Pill tone="mint">
            <BadgeCheck aria-hidden className="size-3" />
            {ITEM_TEXT.hsnValidated(result.code)}
          </Pill>
        )
      }
      hint={result ? <span className={result.valid ? undefined : "text-destructive"}>{result.valid ? result.description : (result.message ?? ITEM_TEXT.hsnInvalid)}</span> : undefined}
    >
      <div className="flex gap-1.5">
        <PosInput
          id="itemHsn"
          value={hsn}
          onChange={(e) => dispatch({ type: "patch", patch: { item_hsn: e.target.value.replace(/\D/g, "") } })}
          onKeyDown={(e) => e.key === "Enter" && onVerify()}
          aria-invalid={result?.valid === false}
          inputMode="numeric"
          maxLength={8}
          className="font-mono"
        />
        <button
          type="button"
          disabled={hsn.length < 2 || verify.isFetching}
          onClick={onVerify}
          className="shrink-0 rounded-lg bg-muted px-3 text-2xs font-semibold text-primary-strong hover:bg-primary hover:text-white disabled:opacity-50"
        >
          {ITEM_TEXT.hsnVerify}
        </button>
      </div>
    </LabeledField>
  );
}

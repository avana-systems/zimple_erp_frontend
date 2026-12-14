"use client";

import { useState } from "react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { useAddPurchaseItem } from "../hooks/useAddPurchaseItem";
import { PURCHASE_ELEMENT_IDS } from "../lib/purchaseElementIds";
import { GridInput } from "./gridInput";

/** Ins: a blank row; typing a barcode, EAN or SKU and pressing Enter fills it. Esc closes it. */
export function PurchaseManualRow({ index, columns, onClose }: { index: number; columns: number; onClose: () => void }) {
  const [code, setCode] = useState("");
  const { scan, error } = useAddPurchaseItem();

  return (
    <tr className="border-b border-border bg-muted/30">
      <td className="px-2 py-1.5 text-2xs text-muted-foreground">{index + 1}</td>
      <td colSpan={columns - 1} className="px-2 py-1.5">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (await scan(code)) {
              setCode("");
              onClose();
            }
          }}
        >
          <GridInput
            id={PURCHASE_ELEMENT_IDS.manualRow}
            autoFocus
            autoComplete="off"
            aria-label={PURCHASE_TEXT.manualRowPlaceholder}
            aria-invalid={!!error}
            placeholder={PURCHASE_TEXT.manualRowPlaceholder}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Escape") return;
              e.stopPropagation();
              onClose();
            }}
            className="h-8 max-w-md"
          />
          {error && <p className="mt-1 text-3xs text-destructive">{error}</p>}
        </form>
      </td>
    </tr>
  );
}

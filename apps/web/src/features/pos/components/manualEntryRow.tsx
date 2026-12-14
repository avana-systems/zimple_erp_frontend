"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { useScanProduct } from "../hooks/useScanProduct";
import { POS_ELEMENT_IDS } from "../lib/posElementIds";

/** Cart row opened with Ins: type a barcode or SKU and press Enter to add that item. */
export function ManualEntryRow({ index, columns, onClose }: { index: number; columns: number; onClose: () => void }) {
  const [code, setCode] = useState("");
  const { scan, error } = useScanProduct();

  return (
    <tr className="border-b border-border/60 bg-secondary/50">
      <td className="px-2 py-2 text-2xs text-muted-foreground">{index + 1}</td>
      <td colSpan={columns - 2} className="px-2 py-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void scan(code);
            setCode("");
          }}
        >
          <input
            id={POS_ELEMENT_IDS.manualRow}
            autoFocus
            autoComplete="off"
            aria-label={POS_TEXT.addManualRow}
            placeholder={POS_TEXT.manualRowPlaceholder}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              // Esc closes the row instead of voiding the bill.
              if (e.key !== "Escape") return;
              e.stopPropagation();
              onClose();
            }}
            aria-invalid={!!error}
            className="h-8 w-full max-w-sm rounded-md border border-border bg-white px-2.5 text-xs outline-none focus:border-primary aria-invalid:border-destructive"
          />
          {error && <p className="mt-1 text-3xs text-destructive">{error}</p>}
        </form>
      </td>
      <td className="py-2 pr-2">
        <button type="button" aria-label={POS_TEXT.cancel} onClick={onClose} className="flex size-6 items-center justify-center rounded text-muted-foreground hover:bg-danger-soft hover:text-danger-strong">
          <X aria-hidden className="size-3.5" />
        </button>
      </td>
    </tr>
  );
}

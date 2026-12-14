"use client";

import { useState } from "react";
import { DASHBOARD_HSN_PATTERN, DASHBOARD_TEXT } from "@zimple/shared";
import { SoftButton } from "./softButton";

/** "Filter by HSN": opens a small box; Enter applies a 2–8 digit HSN, an empty box clears it. */
export function HsnFilter({ value, onChange }: { value: string; onChange: (hsn: string) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const invalid = draft !== "" && !DASHBOARD_HSN_PATTERN.test(draft);

  if (!open) {
    return (
      <SoftButton className="text-xs leading-4" pressed={!!value} onClick={() => setOpen(true)}>
        {value ? `HSN: ${value}` : DASHBOARD_TEXT.filterByHsn}
      </SoftButton>
    );
  }

  return (
    <form
      className="flex items-center gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        if (invalid) return;
        onChange(draft);
        setOpen(false);
      }}
    >
      <input
        autoFocus
        inputMode="numeric"
        value={draft}
        placeholder={DASHBOARD_TEXT.hsnPlaceholder}
        aria-label={DASHBOARD_TEXT.filterByHsn}
        aria-invalid={invalid}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 8))}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="w-32 rounded border border-border bg-white px-2 py-1 text-xs aria-invalid:border-destructive"
      />
      <SoftButton className="text-xs leading-4" disabled={invalid} onClick={() => { onChange(draft); setOpen(false); }}>
        {DASHBOARD_TEXT.save}
      </SoftButton>
    </form>
  );
}

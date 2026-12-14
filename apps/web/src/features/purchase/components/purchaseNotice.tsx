"use client";

import { useEffect, useState } from "react";
import { CircleAlert, CircleCheck, ScanBarcode } from "lucide-react";
import { POS_NOTICE_MS, PURCHASE_TEXT } from "@zimple/shared";
import { usePurchaseBill } from "../hooks/usePurchaseBill";

/**
 * Status line under the item search: the last error, "Added: <item>" for a few seconds, the bill just posted
 * (until the next item), or "Awaiting scan or item search…".
 */
export function PurchaseNotice({ error, postedNo }: { error: string | null; postedNo: string | null }) {
  const { lastAdded, lines } = usePurchaseBill().bill;
  const [now, setNow] = useState(() => Date.now());

  // Re-render once the "Added" notice expires so it goes back to waiting.
  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(() => setNow(Date.now()), POS_NOTICE_MS);
    return () => clearTimeout(timer);
  }, [lastAdded]);

  const recent = lastAdded && now - lastAdded.at < POS_NOTICE_MS ? lastAdded : null;

  let content;
  if (error) {
    content = (
      <>
        <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0 text-destructive" />
        <span className="text-destructive">{error}</span>
      </>
    );
  } else if (recent || (postedNo && lines.length === 0)) {
    content = (
      <>
        <CircleCheck aria-hidden className="mt-px size-3.5 shrink-0 text-success" />
        <span>
          <span className="font-semibold text-success">{recent ? PURCHASE_TEXT.added : PURCHASE_TEXT.posted}:</span>{" "}
          {recent ? recent.name : PURCHASE_TEXT.billPosted(postedNo!)}
        </span>
      </>
    );
  } else {
    content = (
      <>
        <ScanBarcode aria-hidden className="mt-px size-3.5 shrink-0 text-muted-foreground" />
        <span className="truncate text-muted-foreground">{PURCHASE_TEXT.awaiting}</span>
      </>
    );
  }

  return (
    <p role="status" className="flex items-start gap-1.5 rounded-lg bg-secondary px-3 py-2 text-2xs text-foreground">
      {content}
    </p>
  );
}

"use client";

import { useEffect, useState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { formatRupees, POS_NOTICE_MS, POS_TEXT, toPaise } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import type { Bill } from "@/services/salesService";
import { usePosBill } from "../hooks/usePosBill";
import { PosKbd } from "./posKbd";

type CartNoticeProps = { error: string | null; saved: Bill | null };

/**
 * Status box under Scan/Search: the last error, "Added: <item>" for a few seconds, the bill just saved
 * (until the next item), or "Waiting: Awaiting scan or search…".
 */
export function CartNotice({ error, saved }: CartNoticeProps) {
  const { lastAdded, lines } = usePosBill().bill;
  const [now, setNow] = useState(() => Date.now());

  // Re-render once the "Added" notice expires so it goes back to waiting.
  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(() => setNow(Date.now()), POS_NOTICE_MS);
    return () => clearTimeout(timer);
  }, [lastAdded]);

  const recent = lastAdded && now - lastAdded.at < POS_NOTICE_MS ? lastAdded : null;
  const change = saved ? toPaise(saved.change_returned) : 0;

  let content;
  if (error) {
    content = (
      <>
        <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0 text-destructive" />
        <span className="text-destructive">{error}</span>
      </>
    );
  } else if (recent || (saved && lines.length === 0)) {
    content = (
      <>
        <CircleCheck aria-hidden className="mt-px size-3.5 shrink-0 text-success" />
        <span>
          <span className="font-semibold text-success">{recent ? POS_TEXT.added : POS_TEXT.saved}:</span>{" "}
          {recent ? recent.name : `${POS_TEXT.billSaved(saved!.bill_num)}${change > 0 ? ` ${POS_TEXT.change(formatRupees(change))}` : ""}`}
        </span>
      </>
    );
  } else {
    content = (
      <>
        <CircleCheck aria-hidden className="mt-px size-3.5 shrink-0 text-success" />
        <span>
          <span className="font-semibold text-primary">{POS_TEXT.waiting}:</span> {POS_TEXT.awaitingScan}
          <span className="block">
            {POS_TEXT.readyForBarcode} <PosKbd>F2</PosKbd>
          </span>
        </span>
      </>
    );
  }

  return (
    <Panel className="p-3">
      <p role="status" className="flex items-start gap-1.5 text-2xs text-foreground">
        {content}
      </p>
    </Panel>
  );
}

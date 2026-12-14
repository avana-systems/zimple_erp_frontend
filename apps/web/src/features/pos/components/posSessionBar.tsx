"use client";

import { MonitorSmartphone, UserRound } from "lucide-react";
import { POS_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { useMe } from "@/features/session/hooks/useMe";
import { usePosCounter } from "../hooks/usePosCounter";
import { useSyncStatus } from "../hooks/useSyncStatus";

/** Counter name, shift status, cashier and the bill number (NEW until saved; the backend numbers the bill). */
export function PosSessionBar() {
  const counter = usePosCounter().data;
  const shift = useSyncStatus().data?.open_shift;
  const me = useMe().data;
  const cashier = me ? [me.owner.first_name, me.owner.last_name].filter(Boolean).join(" ") : "";

  return (
    <Panel className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
      <span className="flex items-center gap-2">
        <MonitorSmartphone aria-hidden className="size-4 text-foreground" />
        <span className="font-heading text-sm font-semibold text-foreground">{counter?.counter_name ?? POS_TEXT.counterFallback}</span>
        <span className={shift ? "rounded bg-mint px-1.5 py-0.5 text-3xs font-bold text-mint-foreground" : "rounded bg-caution-soft px-1.5 py-0.5 text-3xs font-bold text-caution"}>
          {shift ? POS_TEXT.activeSession : POS_TEXT.noShift}
        </span>
      </span>
      {cashier && (
        <span className="flex items-center gap-1 text-2xs text-muted-foreground">
          <UserRound aria-hidden className="size-3.5" />
          {POS_TEXT.cashier}: <span className="font-semibold text-foreground">{cashier}</span>
        </span>
      )}
      <span className="flex items-center gap-1.5 text-2xs font-semibold text-muted-foreground uppercase">
        <span aria-hidden className="size-1.5 rounded-full bg-success" />
        {POS_TEXT.billNo}: {POS_TEXT.newBillNo}
      </span>
    </Panel>
  );
}

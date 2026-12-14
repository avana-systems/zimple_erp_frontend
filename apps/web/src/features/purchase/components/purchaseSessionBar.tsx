"use client";

import type { ReactNode } from "react";
import { ChevronRight, CircleMinus, UserRound } from "lucide-react";
import { PURCHASE_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";
import { usePurchaseContext } from "../hooks/usePurchaseContext";

/**
 * Breadcrumb, entry status, purchaser, the next bill number (draft: given on saving) and GSTR-2B sync,
 * from GET /purchase-entry/context; the hotkeys box sits on the right.
 */
export function PurchaseSessionBar({ hotkeys }: { hotkeys: ReactNode }) {
  const context = usePurchaseContext().data;
  const blocker = context?.blockers[0];
  const purchaser = context?.purchaser.name;
  const roles = context?.purchaser.roles.join(" / ");
  const billNo = context?.bill_no.next_purchase_entry_no;
  const synced = context?.gsp.configured && context.badges.itc_pending === 0;

  return (
    <Panel className="flex flex-wrap items-start justify-between gap-3 px-4 py-3">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-medium text-foreground">
            {PURCHASE_TEXT.breadcrumbModule}
            <ChevronRight aria-hidden className="size-3 text-muted-foreground" />
            <span className="font-semibold">{PURCHASE_TEXT.breadcrumbPage}</span>
          </span>
          {context && (
            <Pill tone={blocker ? "caution" : "mint"} rounded="full">
              <span aria-hidden className={blocker ? "size-1.5 rounded-full bg-caution" : "size-1.5 rounded-full bg-success"} />
              {blocker ? blocker.message : PURCHASE_TEXT.readyForInward}
            </Pill>
          )}
          {purchaser && (
            <Pill tone="indigo" rounded="full" className="font-semibold">
              <UserRound aria-hidden className="size-3" />
              {PURCHASE_TEXT.purchaser}: <span className="font-bold">{roles ? `${purchaser} (${roles})` : purchaser}</span>
            </Pill>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone="indigo" className="px-2 text-primary">
            {PURCHASE_TEXT.billNo}: {billNo ? `${billNo} ${PURCHASE_TEXT.draft}` : PURCHASE_TEXT.newBillNo}
          </Pill>
          {context && (
            <Pill tone="soft" rounded="full" className="font-semibold">
              <CircleMinus aria-hidden className="size-3" />
              {synced ? PURCHASE_TEXT.gstr2bSynced : PURCHASE_TEXT.gstr2bPending}
            </Pill>
          )}
        </div>
      </div>
      {hotkeys}
    </Panel>
  );
}

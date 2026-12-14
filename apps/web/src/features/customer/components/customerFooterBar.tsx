"use client";

import { CircleCheck, Warehouse } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { PosKbd } from "@/features/pos/components/posKbd";
import { formatRecordDate } from "@/lib/utils/formatRecordDate";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { formatLocationCode } from "../lib/formatLocationCode";

type CustomerFooterBarProps = {
  message: { tone: "error" | "ok"; text: string } | null;
  saving: boolean;
  drafting: boolean;
  onCancel: () => void;
  onDraft: () => void;
  onSave: () => void;
};

/** Origin location and last audit entry on the left; Esc Cancel / Reset, Ctrl+S Save Draft and Save & Update Customer (F10) on the right. */
export function CustomerFooterBar({ message, saving, drafting, onCancel, onDraft, onSave }: CustomerFooterBarProps) {
  const { customer } = useCustomerEditor();
  const origin = customer?.origin_location;

  return (
    <Panel className="sticky bottom-3 z-10 flex flex-col gap-2 px-4 py-3">
      {message && (
        <p role={message.tone === "error" ? "alert" : "status"} className={message.tone === "error" ? "text-2xs text-destructive" : "text-2xs text-success"}>
          {message.text}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-3xs text-muted-foreground">
          {origin && (
            <span className="flex items-center gap-1">
              <Warehouse aria-hidden className="size-3 text-primary" />
              {CUSTOMER_TEXT.footerOrigin}
              <strong className="text-foreground">
                {formatLocationCode(origin.location_master_code)} ({origin.location_name})
              </strong>
            </span>
          )}
          {customer && <span>{CUSTOMER_TEXT.footerAudit(formatRecordDate(customer.updated_at), customer.updated_by_name)}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onCancel} className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-2 text-2xs font-semibold text-foreground hover:bg-muted">
            <PosKbd>Esc</PosKbd>
            {CUSTOMER_TEXT.cancelReset}
          </button>
          <button
            type="button"
            disabled={drafting}
            onClick={onDraft}
            className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-2 text-2xs font-semibold text-foreground hover:bg-muted disabled:opacity-50"
          >
            <PosKbd>Ctrl+S</PosKbd>
            {CUSTOMER_TEXT.saveDraft}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-60"
          >
            <CircleCheck aria-hidden className="size-3.5" />
            {saving ? CUSTOMER_TEXT.saving : CUSTOMER_TEXT.saveCustomer}
            <PosKbd className="bg-white/20 text-white">F10</PosKbd>
          </button>
        </div>
      </div>
    </Panel>
  );
}

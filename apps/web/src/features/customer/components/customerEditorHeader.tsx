"use client";

import { CircleCheck, FileText, Info, MessageCircle, Save, ShieldAlert, ShieldCheck } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { cn } from "@/lib/utils/cn";
import { formatRecordDate } from "@/lib/utils/formatRecordDate";
import { useCustomerEditor } from "../hooks/useCustomerEditor";
import { formatCustomerCode } from "../lib/formatCustomerCode";
import { formatLocationCode } from "../lib/formatLocationCode";

export type CustomerEditorView = "edit" | "audit";

type CustomerEditorHeaderProps = {
  view: CustomerEditorView;
  onView: (view: CustomerEditorView) => void;
  saving: boolean;
  verifying: boolean;
  sending: boolean;
  onSave: () => void;
  onStatement: () => void;
  onWhatsapp: () => void;
  onVerifyGstin: () => void;
};

/** EDIT MODE badge with Edit / View-Audit tabs, name, account id / created / origin / last active, the statement and save buttons, and the GSTIN note. */
export function CustomerEditorHeader({ view, onView, saving, verifying, sending, onSave, onStatement, onWhatsapp, onVerifyGstin }: CustomerEditorHeaderProps) {
  const { customer, state } = useCustomerEditor();
  const name = state.form.customer_name.trim() || CUSTOMER_TEXT.newTitle;
  const gstinActive = customer?.customer_gstin_status?.toLowerCase() === "active";
  const origin = customer?.origin_location;
  const last = customer?.last_activity;

  return (
    <Panel className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-1">
            <span className="flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-3xs font-bold text-white">
              <span aria-hidden className="size-1.5 rounded-full bg-white" />
              {customer ? CUSTOMER_TEXT.editMode : CUSTOMER_TEXT.newMode}
            </span>
            {customer &&
              (["edit", "audit"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={view === tab}
                  onClick={() => onView(tab)}
                  className={cn("rounded px-2 py-0.5 text-3xs font-semibold", view === tab ? "bg-muted text-primary" : "text-muted-foreground hover:bg-secondary")}
                >
                  {tab === "edit" ? CUSTOMER_TEXT.tabEdit : CUSTOMER_TEXT.tabAudit}
                </button>
              ))}
          </div>
          <h1 className="truncate font-heading text-xl leading-7 font-semibold text-foreground">{name}</h1>
          {customer && (
            <div className="flex flex-col gap-0.5 text-3xs text-muted-foreground">
              <p className="flex flex-wrap items-center gap-1.5">
                <span>
                  {CUSTOMER_TEXT.accountId} <strong className="text-foreground">{formatCustomerCode(customer.customer_master_code)}</strong>
                </span>
                <span aria-hidden>•</span>
                <span>{CUSTOMER_TEXT.created(formatRecordDate(customer.created_at), customer.created_by_name)}</span>
              </p>
              <p className="flex flex-wrap items-center gap-1.5">
                {origin && (
                  <span className="flex items-center gap-1 font-semibold text-success">
                    <CircleCheck aria-hidden className="size-3" />
                    {CUSTOMER_TEXT.origin(`${origin.location_name} (${formatLocationCode(origin.location_master_code)})`)}
                  </span>
                )}
                {origin && last && <span aria-hidden>•</span>}
                {last && (
                  <span className="font-medium text-primary">
                    {CUSTOMER_TEXT.lastActive(last.counter_name ?? last.location_name ?? last.bill_num, formatRecordDate(last.sale_date_time))}
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            disabled={!customer}
            onClick={onStatement}
            className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-2xs font-semibold text-foreground hover:bg-muted disabled:opacity-50"
          >
            <FileText aria-hidden className="size-3.5" />
            {CUSTOMER_TEXT.ledgerStatement}
          </button>
          <button
            type="button"
            disabled={!customer || sending}
            onClick={onWhatsapp}
            className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-2xs font-semibold text-success hover:bg-muted disabled:opacity-50"
          >
            <MessageCircle aria-hidden className="size-3.5" />
            {CUSTOMER_TEXT.whatsappStatement}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-60"
          >
            <Save aria-hidden className="size-3.5" />
            {saving ? CUSTOMER_TEXT.saving : customer ? CUSTOMER_TEXT.saveUpdate : CUSTOMER_TEXT.saveNew}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-secondary px-3 py-2.5">
        <span className="flex max-w-xl items-start gap-2 text-3xs leading-4 text-foreground">
          <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-primary" />
          {CUSTOMER_TEXT.mandatoryNote}
        </span>
        {customer?.customer_gstin &&
          (gstinActive ? (
            <span className="flex items-center gap-1 rounded-full bg-mint px-2 py-1 text-3xs font-semibold text-mint-foreground">
              <ShieldCheck aria-hidden className="size-3" />
              {CUSTOMER_TEXT.gstinVerifiedActive}
            </span>
          ) : (
            <button
              type="button"
              disabled={verifying}
              onClick={onVerifyGstin}
              className="flex items-center gap-1 rounded-full bg-caution-soft px-2 py-1 text-3xs font-semibold text-caution hover:opacity-80 disabled:opacity-50"
            >
              <ShieldAlert aria-hidden className="size-3" />
              {CUSTOMER_TEXT.gstinNotVerified} · {CUSTOMER_TEXT.gstinVerify}
            </button>
          ))}
      </div>
    </Panel>
  );
}

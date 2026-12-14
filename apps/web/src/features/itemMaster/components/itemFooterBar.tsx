"use client";

import { CircleCheck, CircleAlert, Clock } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { PosKbd } from "@/features/pos/components/posKbd";
import { useItemEditor } from "../hooks/useItemEditor";
import { formatActor } from "../lib/formatActor";
import { formatRecordDate } from "@/lib/utils/formatRecordDate";

type ItemFooterBarProps = {
  message: { tone: "error" | "ok"; text: string } | null;
  saving: boolean;
  drafting: boolean;
  onCancel: () => void;
  onDraft: () => void;
  onSave: () => void;
};

/** Created by / e-invoice sync / billing status on the left; Cancel / Reset, Save Draft and Save & Update on the right. */
export function ItemFooterBar({ message, saving, drafting, onCancel, onDraft, onSave }: ItemFooterBarProps) {
  const { item } = useItemEditor();
  const ready = item?.compliance.einvoice_ready;

  return (
    <Panel className="sticky bottom-3 z-10 flex flex-col gap-2 px-5 py-3">
      {message && (
        <p role={message.tone === "error" ? "alert" : "status"} className={message.tone === "error" ? "text-2xs text-destructive" : "text-2xs text-success"}>
          {message.text}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {item ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-3xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock aria-hidden className="size-3" />
              {ITEM_TEXT.created(formatRecordDate(item.created_at), formatActor(item.created_by_actor))}
            </span>
            <span className={ready ? "flex items-center gap-1 text-success" : "flex items-center gap-1 text-caution"}>
              {ready ? <CircleCheck aria-hidden className="size-3" /> : <CircleAlert aria-hidden className="size-3" />}
              {ready ? ITEM_TEXT.syncOk : ITEM_TEXT.syncMissing}
            </span>
            <span className={item.is_active ? "font-semibold text-success" : "font-semibold text-destructive"}>
              {item.is_active ? ITEM_TEXT.statusActive : ITEM_TEXT.statusInactive}
            </span>
          </div>
        ) : (
          <span />
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-2xs font-semibold text-muted-foreground hover:bg-secondary"
          >
            <PosKbd>Esc</PosKbd>
            {ITEM_TEXT.cancelReset}
          </button>
          <button
            type="button"
            disabled={drafting}
            onClick={onDraft}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-2xs font-semibold text-foreground hover:bg-muted disabled:opacity-50"
          >
            <PosKbd>Ctrl+S</PosKbd>
            {ITEM_TEXT.saveDraft}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="rounded-lg bg-primary px-4 py-2 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-60"
          >
            {saving ? ITEM_TEXT.saving : ITEM_TEXT.saveItem}
          </button>
        </div>
      </div>
    </Panel>
  );
}

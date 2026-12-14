"use client";

import { Barcode, Copy, Info, Save, ShieldCheck } from "lucide-react";
import { ITEM_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";
import { useItemEditor } from "../hooks/useItemEditor";
import { formatActor } from "../lib/formatActor";
import { formatRecordDate } from "@/lib/utils/formatRecordDate";

type ItemEditorHeaderProps = {
  saving: boolean;
  duplicating: boolean;
  labelling: boolean;
  onSave: () => void;
  onDuplicate: () => void;
  onBarcodeLabel: () => void;
};

/** EDIT MODE / NEW ITEM badge, item name, SKU, last change, the action buttons, and the mandatory-fields note. */
export function ItemEditorHeader({ saving, duplicating, labelling, onSave, onDuplicate, onBarcodeLabel }: ItemEditorHeaderProps) {
  const { item, state } = useItemEditor();
  const name = state.form.item_name.trim() || ITEM_TEXT.newItemTitle;
  const sku = state.form.item_master_product_code;
  const hasBarcode = !!item?.barcodes.length;

  return (
    <Panel className="flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone={item ? "indigo" : "mint"}>{item ? ITEM_TEXT.editMode : ITEM_TEXT.newMode}</Pill>
            <h1 className="truncate font-heading text-heading-sm font-semibold text-foreground">{name}</h1>
            {sku && <span className="text-xs font-medium text-muted-foreground">{ITEM_TEXT.sku}: {sku}</span>}
          </div>
          {item && (
            <p className="flex flex-wrap items-center gap-1 text-2xs text-muted-foreground">
              {ITEM_TEXT.lastModified(formatRecordDate(item.updated_at), formatActor(item.updated_by_actor))}
              <span aria-hidden>•</span>
              <span className={item.compliance.einvoice_ready ? "font-semibold text-success" : "font-semibold text-caution"}>
                {item.compliance.einvoice_ready ? ITEM_TEXT.einvoiceReady : ITEM_TEXT.einvoiceMissing(item.compliance.missing.join(", "))}
              </span>
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!item || duplicating}
            onClick={onDuplicate}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-2xs font-semibold text-foreground hover:bg-muted disabled:opacity-50"
          >
            <Copy aria-hidden className="size-3.5" />
            {ITEM_TEXT.duplicateVariant}
          </button>
          <button
            type="button"
            disabled={!item || labelling}
            onClick={onBarcodeLabel}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-2xs font-semibold text-foreground hover:bg-muted disabled:opacity-50"
          >
            <Barcode aria-hidden className="size-3.5" />
            {hasBarcode || !item ? ITEM_TEXT.barcodeLabel : ITEM_TEXT.generateBarcode}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-60"
          >
            <Save aria-hidden className="size-3.5" />
            {saving ? ITEM_TEXT.saving : item ? ITEM_TEXT.saveUpdate : ITEM_TEXT.saveNew}
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-muted bg-surface-soft px-5 py-2 text-2xs">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Info aria-hidden className="size-3.5 text-primary" />
          {ITEM_TEXT.mandatoryNote}
        </span>
        <span className="flex items-center gap-1 font-semibold text-success">
          <ShieldCheck aria-hidden className="size-3.5" />
          {ITEM_TEXT.gstinValidated}
        </span>
      </div>
    </Panel>
  );
}

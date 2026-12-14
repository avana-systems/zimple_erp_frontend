"use client";

import { useState } from "react";
import { PURCHASE_TEXT, type PurchaseShortcutAction } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";
import { Skeleton } from "@/components/layout/skeleton";
import { focusById } from "@/lib/utils/focusById";
import { toApiError } from "@/services/toApiError";
import { useHoldPurchaseBill } from "../hooks/useHoldPurchaseBill";
import { useImportLines } from "../hooks/useImportLines";
import { usePostPurchaseBill } from "../hooks/usePostPurchaseBill";
import { usePurchaseBill } from "../hooks/usePurchaseBill";
import { usePurchaseContext } from "../hooks/usePurchaseContext";
import { usePurchaseLocation } from "../hooks/usePurchaseLocation";
import { usePurchasePreview } from "../hooks/usePurchasePreview";
import { usePurchaseSettlement } from "../hooks/usePurchaseSettlement";
import { usePurchaseShortcuts } from "../hooks/usePurchaseShortcuts";
import { useRecallPurchaseBill } from "../hooks/useRecallPurchaseBill";
import { getPostProblem } from "../lib/getPostProblem";
import { PURCHASE_ELEMENT_IDS } from "../lib/purchaseElementIds";
import { CategoryPanel } from "./categoryPanel";
import { InwardItemsPanel } from "./inwardItemsPanel";
import { ItemScanPanel } from "./itemScanPanel";
import { PurchaseHotkeys } from "./purchaseHotkeys";
import { PurchaseSessionBar } from "./purchaseSessionBar";
import { PurchaseSettlementPanel } from "./purchaseSettlementPanel";
import { PurchaseTaxSlabStrip } from "./purchaseTaxSlabStrip";
import { SupplierCard } from "./supplierCard";

/**
 * Purchase Invoice entry: supplier, scan / search, the inward grid, tax slabs, rapid categories and settlement,
 * with F-key hotkeys. Totals are estimated in the browser as lines are added, then replaced by
 * POST /purchase-invoices/preview once the bill is complete; F10 saves and posts in one call.
 */
export function PurchaseScreen() {
  const location = usePurchaseLocation();
  const context = usePurchaseContext();
  const { bill, dispatch } = usePurchaseBill();
  const preview = usePurchasePreview();
  const { settlement, estimated } = usePurchaseSettlement(preview.data);
  const post = usePostPurchaseBill();
  const hold = useHoldPurchaseBill();
  const recall = useRecallPurchaseBill();
  const importLines = useImportLines();
  const [manualRow, setManualRow] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const busy = post.isPending || hold.isPending || recall.isPending || importLines.isPending;
  const problem = getPostProblem(bill) ?? (preview.error ? toApiError(preview.error).message : null);
  const canPost = bill.lines.length > 0 && !!preview.data && !problem && !busy && context.data?.can_post !== false;
  const actionError = post.error ?? hold.error ?? recall.error ?? importLines.error;
  const lastLine = bill.lines.at(-1);

  const onPost = () => canPost && post.mutate(undefined, { onSuccess: () => focusById(PURCHASE_ELEMENT_IDS.scan) });
  const onHold = () => bill.lines.length > 0 && !busy && hold.mutate();
  const onClear = () => bill.lines.length > 0 && window.confirm(PURCHASE_TEXT.confirmClear) && dispatch({ type: "clear" });
  const onManualRow = (open: boolean) => {
    setManualRow(open);
    if (open) focusById(PURCHASE_ELEMENT_IDS.manualRow);
  };

  const handlers: Record<PurchaseShortcutAction, () => void> = {
    help: () => setHelpOpen((open) => !open),
    scan: () => focusById(PURCHASE_ELEMENT_IDS.scan),
    qty: () => lastLine && focusById(`${PURCHASE_ELEMENT_IDS.qtyPrefix}${lastLine.key}`),
    hold: onHold,
    discount: () => lastLine && focusById(`${PURCHASE_ELEMENT_IDS.discountPrefix}${lastLine.key}`),
    terms: () => focusById(PURCHASE_ELEMENT_IDS.terms),
    post: onPost,
    supplier: () => focusById(PURCHASE_ELEMENT_IDS.supplierSearch),
    manualRow: () => onManualRow(true),
    search: () => focusById(PURCHASE_ELEMENT_IDS.search),
    clear: onClear,
  };
  usePurchaseShortcuts(handlers);

  if (location.error) return <Panel className="p-5 text-sm text-destructive">{toApiError(location.error).message}</Panel>;
  if (location.isSuccess && !location.location) return <Panel className="p-5 text-sm text-muted-foreground">{PURCHASE_TEXT.noLocation}</Panel>;
  if (!location.location) return <Skeleton className="h-40 rounded-xl" />;

  return (
    <>
      <PurchaseSessionBar hotkeys={<PurchaseHotkeys onAction={(action) => handlers[action]()} helpOpen={helpOpen} />} />

      <div className="grid items-start gap-4 lg:grid-cols-[330px_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          <SupplierCard />
          <ItemScanPanel actionError={actionError ? toApiError(actionError).message : null} postedNo={post.data?.purchase_entry_no ?? null} />
          <PurchaseSettlementPanel
            preview={settlement}
            estimated={estimated}
            calculating={preview.pending || preview.isFetching}
            problem={problem}
            posting={post.isPending}
            canPost={canPost}
            onPost={onPost}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <InwardItemsPanel
            preview={settlement}
            busy={busy}
            manualRow={manualRow}
            onManualRow={onManualRow}
            importOpen={importOpen}
            onImportOpen={setImportOpen}
            onImport={(source) => importLines.mutate(source)}
            onHold={onHold}
            onRecall={(ref) => recall.mutate(ref)}
            onClear={onClear}
            onScan={handlers.scan}
          />
          <PurchaseTaxSlabStrip slabs={settlement?.summary.tax_slabs} link={bill.link} hasLines={bill.lines.length > 0} />
          <CategoryPanel />
        </div>
      </div>
    </>
  );
}

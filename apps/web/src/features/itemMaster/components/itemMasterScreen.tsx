"use client";

import { useState } from "react";
import { ITEM_TEXT, type ItemShortcutAction } from "@zimple/shared";
import { Skeleton } from "@/components/layout/skeleton";
import { useItemReferenceData } from "@/features/pos/hooks/useItemReferenceData";
import { focusById } from "@/lib/utils/focusById";
import { itemMasterService } from "@/services/itemMasterService";
import { toApiError } from "@/services/toApiError";
import { useDuplicateItem } from "../hooks/useDuplicateItem";
import { useItemEditor } from "../hooks/useItemEditor";
import { useItemGroups } from "../hooks/useItemGroups";
import { useItemMutation } from "../hooks/useItemMutation";
import { useItemShortcuts } from "../hooks/useItemShortcuts";
import { useItemTypes } from "../hooks/useItemTypes";
import { useSaveItem } from "../hooks/useSaveItem";
import { useSaveItemDraft } from "../hooks/useSaveItemDraft";
import { getItemFormProblem } from "../lib/getItemFormProblem";
import { ITEM_ELEMENT_IDS } from "../lib/itemElementIds";
import { BasicInfoSection } from "./basicInfoSection";
import { CategorySection } from "./categorySection";
import { DescriptionSection } from "./descriptionSection";
import { ItemCatalogPanel } from "./itemCatalogPanel";
import { ItemEditorHeader } from "./itemEditorHeader";
import { ItemFooterBar } from "./itemFooterBar";
import { ItemHotkeys } from "./itemHotkeys";
import { ItemSessionBar } from "./itemSessionBar";
import { MediaSection } from "./mediaSection";
import { PackagingSection } from "./packagingSection";

type Message = { tone: "error" | "ok"; text: string } | null;

/**
 * Item Master Creation & Edit: the catalog on the left, the five-section item form on the right.
 * F10 saves (POST new / PATCH edit), Ctrl+S keeps a draft, Esc resets, Ins starts a New SKU, F2 searches.
 */
export function ItemMasterScreen() {
  const { state, dispatch, item, loading, dirty } = useItemEditor();
  const { taxes } = useItemReferenceData();
  const itemTypes = useItemTypes();
  const groups = useItemGroups(state.form.item_category_id);
  const save = useSaveItem();
  const duplicate = useDuplicateItem();
  const draft = useSaveItemDraft();
  const generateBarcode = useItemMutation<void>(item?.id ?? null, (id) => itemMasterService.generateBarcode(id));
  const [helpOpen, setHelpOpen] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  const fail = (error: unknown) => setMessage({ tone: "error", text: toApiError(error).message });
  const leave = () => !dirty || window.confirm(ITEM_TEXT.confirmDiscard);

  const onSelect = (id: string) => {
    if (id === state.selectedId || !leave()) return;
    setMessage(null);
    dispatch({ type: "select", id });
  };
  const onNew = () => {
    if (!leave()) return;
    setMessage(null);
    dispatch({ type: "newItem" });
    focusById(ITEM_ELEMENT_IDS.itemName);
  };
  const onSave = () => {
    if (save.isPending) return;
    const itemTypeId = item?.item_type_id ?? itemTypes.data?.defaultId;
    if (!itemTypeId) return setMessage({ tone: "error", text: ITEM_TEXT.noItemType });
    const problem = getItemFormProblem(state.form, taxes, !!groups.data?.length);
    if (problem) return setMessage({ tone: "error", text: problem });
    save.mutate(
      { form: state.form, item, itemTypeId, queued: state.queued },
      {
        onSuccess: ({ saved, followUpError }) => {
          dispatch({ type: "clearQueue" });
          if (!item) dispatch({ type: "select", id: saved.id });
          if (followUpError) fail(followUpError);
          else setMessage({ tone: "ok", text: ITEM_TEXT.saved });
        },
        onError: fail,
      },
    );
  };
  const onDraft = () =>
    !draft.isPending &&
    draft.mutate({ form: state.form, itemId: item?.id ?? null }, { onSuccess: () => setMessage({ tone: "ok", text: ITEM_TEXT.draftSaved }), onError: fail });
  const onDuplicate = () => {
    if (!item || !leave()) return;
    duplicate.mutate(item.id, {
      onSuccess: (copy) => {
        dispatch({ type: "select", id: copy.id });
        setMessage({ tone: "ok", text: ITEM_TEXT.duplicated });
      },
      onError: fail,
    });
  };
  const onBarcodeLabel = () => item && !item.barcodes.length && generateBarcode.mutate(undefined, { onError: fail });
  const onCancel = () => {
    if (dirty && !window.confirm(ITEM_TEXT.confirmDiscard)) return;
    setMessage(null);
    dispatch({ type: "reset" });
  };

  const handlers: Record<ItemShortcutAction, () => void> = {
    help: () => setHelpOpen((open) => !open),
    search: () => focusById(ITEM_ELEMENT_IDS.catalogSearch),
    draft: onDraft,
    save: onSave,
    cancel: () => (helpOpen ? setHelpOpen(false) : onCancel()),
    new: onNew,
  };
  useItemShortcuts(handlers);

  return (
    <>
      <ItemSessionBar hotkeys={<ItemHotkeys onAction={(action) => handlers[action]()} helpOpen={helpOpen} />} />
      <div className="grid items-start gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <ItemCatalogPanel selectedId={state.selectedId} onSelect={onSelect} onNew={onNew} />
        {loading ? (
          <Skeleton className="h-96 rounded-xl" />
        ) : (
          <div className="flex min-w-0 flex-col gap-4">
            <ItemEditorHeader
              saving={save.isPending}
              duplicating={duplicate.isPending}
              labelling={generateBarcode.isPending || !!item?.barcodes.length}
              onSave={onSave}
              onDuplicate={onDuplicate}
              onBarcodeLabel={onBarcodeLabel}
            />
            <BasicInfoSection />
            <PackagingSection />
            <CategorySection />
            <MediaSection />
            <DescriptionSection />
            <ItemFooterBar message={message} saving={save.isPending} drafting={draft.isPending} onCancel={onCancel} onDraft={onDraft} onSave={onSave} />
          </div>
        )}
      </div>
    </>
  );
}

"use client";

import { useMutation } from "@tanstack/react-query";
import { itemMasterService } from "@/services/itemMasterService";
import type { ItemForm } from "../lib/itemFormTypes";

/** "Save Draft" (Ctrl+S): keeps the form as typed on the server, without validation. */
export function useSaveItemDraft() {
  return useMutation({
    mutationFn: ({ form, itemId }: { form: ItemForm; itemId: string | null }) =>
      itemMasterService.saveDraft({
        ...(itemId ? { item_master_id: itemId } : {}),
        ...(form.item_name.trim() ? { draft_title: form.item_name.trim() } : {}),
        payload: form,
      }),
  });
}

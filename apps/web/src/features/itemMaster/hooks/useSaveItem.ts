"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { itemMasterService, type ItemDetail } from "@/services/itemMasterService";
import type { ItemForm, QueuedImage } from "../lib/itemFormTypes";
import { ITEM_QUERY_KEYS } from "../lib/itemQueryKeys";
import { toSaveItemRequest } from "../lib/toSaveItemRequest";

type SaveInput = { form: ItemForm; item: ItemDetail | null; itemTypeId: string; queued: QueuedImage[] };

/** The saved item, and the error of a step after the save (new barcode, pack shots) if one failed. */
export type SaveResult = { saved: ItemDetail; followUpError: unknown };

/**
 * "Save & Update (F10)": creates the item (POST) or saves the edit (PATCH with its version), then adds a
 * changed primary barcode and uploads pack shots picked before saving. Those later steps don't undo the
 * save: their error comes back in `followUpError` so the page still moves to the saved item.
 */
export function useSaveItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ form, item, itemTypeId, queued }: SaveInput): Promise<SaveResult> => {
      const saved = item
        ? await itemMasterService.update(item.id, toSaveItemRequest(form, { itemTypeId: item.item_type_id, version: item.version }))
        : await itemMasterService.create(toSaveItemRequest(form, { itemTypeId }));

      let followUpError: unknown = null;
      try {
        const barcode = form.barcode.trim();
        if (item && barcode && !item.barcodes.some((b) => b.item_barcode === barcode)) await itemMasterService.addBarcode(saved.id, barcode);
        for (const image of queued) await itemMasterService.uploadImage(saved.id, image.file, image.view);
      } catch (error) {
        followUpError = error;
      }

      const fresh = item || queued.length ? await itemMasterService.detail(saved.id) : saved;
      return { saved: fresh, followUpError };
    },
    onSuccess: ({ saved }) => {
      queryClient.setQueryData(ITEM_QUERY_KEYS.detail(saved.id), saved);
      void queryClient.invalidateQueries({ queryKey: ITEM_QUERY_KEYS.catalogAll });
      void queryClient.invalidateQueries({ queryKey: ITEM_QUERY_KEYS.catalogSummary });
    },
  });
}

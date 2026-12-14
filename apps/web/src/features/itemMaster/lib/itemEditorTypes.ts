import type { ItemImageView } from "@zimple/shared";
import type { ItemDetail } from "@/services/itemMasterService";
import type { BundleRow, CategoryRow, ItemForm, ItemFormPatch, QueuedImage } from "./itemFormTypes";

/** The item being edited: which one (null = New SKU), the form, its saved copy and pack shots waiting to upload. */
export type ItemEditorState = {
  selectedId: string | null;
  /** `${id}:${updated_at}:${barcodes}` of the item the form was loaded from; a refetch of the same state is ignored. */
  loadedKey: string | null;
  form: ItemForm;
  saved: ItemForm;
  queued: QueuedImage[];
};

export type ItemEditorAction =
  | { type: "select"; id: string }
  | { type: "newItem" }
  | { type: "loaded"; item: ItemDetail }
  | { type: "patch"; patch: ItemFormPatch }
  | { type: "reset" }
  | { type: "addSecondary" }
  | { type: "updateSecondary"; key: string; patch: Partial<Omit<CategoryRow, "key">> }
  | { type: "removeSecondary"; key: string }
  | { type: "addBundle"; row: Omit<BundleRow, "key"> }
  | { type: "updateBundle"; key: string; qty: string }
  | { type: "removeBundle"; key: string }
  | { type: "queueImages"; files: File[]; view: ItemImageView }
  | { type: "unqueueImage"; key: string }
  | { type: "clearQueue" };

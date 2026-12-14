import { emptyItemForm } from "./emptyItemForm";
import type { ItemEditorAction, ItemEditorState } from "./itemEditorTypes";
import type { ItemForm } from "./itemFormTypes";
import { toItemForm } from "./toItemForm";

const blank = emptyItemForm();

export const INITIAL_ITEM_EDITOR: ItemEditorState = { selectedId: null, loadedKey: null, form: blank, saved: blank, queued: [] };

/** Frees the object URLs of pack shot previews that are dropped. */
function revoke(images: ItemEditorState["queued"]) {
  for (const image of images) URL.revokeObjectURL(image.previewUrl);
}

/** The fresh saved form, except fields the user changed since the last load. */
function keepEdits(state: ItemEditorState, loaded: ItemForm): ItemForm {
  const merged = { ...loaded };
  for (const field of Object.keys(loaded) as (keyof ItemForm)[]) {
    if (JSON.stringify(state.form[field]) !== JSON.stringify(state.saved[field])) Object.assign(merged, { [field]: state.form[field] });
  }
  return merged;
}

export function itemEditorReducer(state: ItemEditorState, action: ItemEditorAction): ItemEditorState {
  const form = state.form;
  switch (action.type) {
    case "select":
      revoke(state.queued);
      return { ...INITIAL_ITEM_EDITOR, selectedId: action.id };
    case "newItem":
      revoke(state.queued);
      return INITIAL_ITEM_EDITOR;
    case "loaded": {
      const key = `${action.item.id}:${action.item.updated_at}:${action.item.barcodes.map((b) => b.item_barcode).join(",")}`;
      if (key === state.loadedKey) return state;
      const loaded = toItemForm(action.item);
      // Same item saved again (or a barcode added): keep what the user is still editing, take the rest.
      const sameItem = state.loadedKey?.startsWith(`${action.item.id}:`);
      return { ...state, selectedId: action.item.id, loadedKey: key, form: sameItem ? keepEdits(state, loaded) : loaded, saved: loaded };
    }
    case "patch":
      return { ...state, form: { ...form, ...action.patch } };
    case "reset":
      revoke(state.queued);
      return { ...state, form: state.saved, queued: [] };
    case "addSecondary":
      return { ...state, form: { ...form, secondary: [...form.secondary, { key: crypto.randomUUID(), item_category_id: "", item_group_id: "", item_sub_group_id: "" }] } };
    case "updateSecondary":
      return {
        ...state,
        form: { ...form, secondary: form.secondary.map((row) => (row.key === action.key ? { ...row, ...action.patch } : row)) },
      };
    case "removeSecondary":
      return { ...state, form: { ...form, secondary: form.secondary.filter((row) => row.key !== action.key) } };
    case "addBundle":
      if (form.bundle.some((row) => row.item_master_id === action.row.item_master_id)) return state;
      return { ...state, form: { ...form, bundle: [...form.bundle, { key: crypto.randomUUID(), ...action.row }] } };
    case "updateBundle":
      return { ...state, form: { ...form, bundle: form.bundle.map((row) => (row.key === action.key ? { ...row, qty: action.qty } : row)) } };
    case "removeBundle":
      return { ...state, form: { ...form, bundle: form.bundle.filter((row) => row.key !== action.key) } };
    case "queueImages":
      return {
        ...state,
        queued: [
          ...state.queued,
          ...action.files.map((file) => ({ key: crypto.randomUUID(), file, view: action.view, previewUrl: URL.createObjectURL(file) })),
        ],
      };
    case "unqueueImage":
      revoke(state.queued.filter((image) => image.key === action.key));
      return { ...state, queued: state.queued.filter((image) => image.key !== action.key) };
    case "clearQueue":
      revoke(state.queued);
      return { ...state, queued: [] };
  }
}

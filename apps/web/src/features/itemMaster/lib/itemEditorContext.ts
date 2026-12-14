import { createContext, type Dispatch } from "react";
import type { ItemDetail } from "@/services/itemMasterService";
import type { ItemEditorAction, ItemEditorState } from "./itemEditorTypes";

export type ItemEditorValue = {
  state: ItemEditorState;
  dispatch: Dispatch<ItemEditorAction>;
  /** The saved item being edited (null while creating a New SKU or loading). */
  item: ItemDetail | null;
  loading: boolean;
  dirty: boolean;
};

export const ItemEditorContext = createContext<ItemEditorValue | null>(null);

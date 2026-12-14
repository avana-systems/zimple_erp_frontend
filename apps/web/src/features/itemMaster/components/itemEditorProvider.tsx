"use client";

import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import { useItemDetail } from "../hooks/useItemDetail";
import { ItemEditorContext } from "../lib/itemEditorContext";
import { INITIAL_ITEM_EDITOR, itemEditorReducer } from "../lib/itemEditorReducer";

/** Holds the Item Master form; loads the selected item's saved data into it. */
export function ItemEditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(itemEditorReducer, INITIAL_ITEM_EDITOR);
  const detail = useItemDetail(state.selectedId);
  const item = state.selectedId && detail.data?.id === state.selectedId ? detail.data : null;

  useEffect(() => {
    if (item) dispatch({ type: "loaded", item });
  }, [item]);

  const dirty = state.queued.length > 0 || JSON.stringify(state.form) !== JSON.stringify(state.saved);
  const value = useMemo(
    () => ({ state, dispatch, item, loading: !!state.selectedId && !item && detail.isPending, dirty }),
    [state, item, detail.isPending, dirty],
  );
  return <ItemEditorContext.Provider value={value}>{children}</ItemEditorContext.Provider>;
}

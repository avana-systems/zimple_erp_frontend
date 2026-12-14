"use client";

import { useContext } from "react";
import { ItemEditorContext } from "../lib/itemEditorContext";

/** The Item Master form state; use inside ItemEditorProvider. */
export function useItemEditor() {
  const value = useContext(ItemEditorContext);
  if (!value) throw new Error("useItemEditor must be used inside ItemEditorProvider");
  return value;
}

"use client";

import { useContext } from "react";
import { CustomerEditorContext } from "../lib/customerEditorContext";

/** The Customer form state; use inside CustomerEditorProvider. */
export function useCustomerEditor() {
  const value = useContext(CustomerEditorContext);
  if (!value) throw new Error("useCustomerEditor must be used inside CustomerEditorProvider");
  return value;
}

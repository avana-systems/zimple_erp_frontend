"use client";

import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import { useCustomerDetail } from "../hooks/useCustomerDetail";
import { CustomerEditorContext } from "../lib/customerEditorContext";
import { customerEditorReducer, INITIAL_CUSTOMER_EDITOR } from "../lib/customerEditorReducer";

/** Holds the Customer form; loads the selected customer's saved data into it. */
export function CustomerEditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(customerEditorReducer, INITIAL_CUSTOMER_EDITOR);
  const detail = useCustomerDetail(state.selectedId);
  const customer = state.selectedId && detail.data?.id === state.selectedId ? detail.data : null;

  useEffect(() => {
    if (customer) dispatch({ type: "loaded", customer });
  }, [customer]);

  const dirty = JSON.stringify(state.form) !== JSON.stringify(state.saved);
  const value = useMemo(
    () => ({ state, dispatch, customer, loading: !!state.selectedId && !customer && detail.isPending, dirty }),
    [state, customer, detail.isPending, dirty],
  );
  return <CustomerEditorContext.Provider value={value}>{children}</CustomerEditorContext.Provider>;
}

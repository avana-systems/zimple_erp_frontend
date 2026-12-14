"use client";

import { useMemo, useReducer, type ReactNode } from "react";
import { PosBillContext } from "../lib/posBillContext";
import { POS_BILL_INITIAL_STATE } from "../lib/posBillInitialState";
import { posBillReducer } from "../lib/posBillReducer";

/** Holds the bill being rung up for every POS panel inside it. */
export function PosBillProvider({ children }: { children: ReactNode }) {
  const [bill, dispatch] = useReducer(posBillReducer, POS_BILL_INITIAL_STATE);
  const value = useMemo(() => ({ bill, dispatch }), [bill]);
  return <PosBillContext.Provider value={value}>{children}</PosBillContext.Provider>;
}

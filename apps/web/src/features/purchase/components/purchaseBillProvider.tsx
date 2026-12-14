"use client";

import { useMemo, useReducer, type ReactNode } from "react";
import { newPurchaseBill } from "../lib/newPurchaseBill";
import { PurchaseBillContext } from "../lib/purchaseBillContext";
import { purchaseBillReducer } from "../lib/purchaseBillReducer";

/** Holds the purchase bill being entered for every panel inside it. */
export function PurchaseBillProvider({ children }: { children: ReactNode }) {
  const [bill, dispatch] = useReducer(purchaseBillReducer, undefined, newPurchaseBill);
  const value = useMemo(() => ({ bill, dispatch }), [bill]);
  return <PurchaseBillContext.Provider value={value}>{children}</PurchaseBillContext.Provider>;
}

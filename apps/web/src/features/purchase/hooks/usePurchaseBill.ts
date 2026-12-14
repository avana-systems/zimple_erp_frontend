"use client";

import { useContext } from "react";
import { PurchaseBillContext } from "../lib/purchaseBillContext";

/** The purchase bill being entered and its dispatch. Must be used inside PurchaseBillProvider. */
export function usePurchaseBill() {
  const value = useContext(PurchaseBillContext);
  if (!value) throw new Error("usePurchaseBill must be used inside PurchaseBillProvider");
  return value;
}

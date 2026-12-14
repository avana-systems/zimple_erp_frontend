"use client";

import { useContext } from "react";
import { PosBillContext } from "../lib/posBillContext";

/** The bill being rung up and its dispatch. Must be used inside PosBillProvider. */
export function usePosBill() {
  const value = useContext(PosBillContext);
  if (!value) throw new Error("usePosBill must be used inside PosBillProvider");
  return value;
}

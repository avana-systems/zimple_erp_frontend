"use client";

import type { ReactNode } from "react";
import { FieldVariantContext, type FieldVariant } from "./fieldVariantContext";

/** Sets how every form field inside it looks (see FieldVariant). */
export function FieldVariantProvider({ value, children }: { value: FieldVariant; children: ReactNode }) {
  return <FieldVariantContext.Provider value={value}>{children}</FieldVariantContext.Provider>;
}

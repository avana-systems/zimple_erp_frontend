"use client";

import { useContext } from "react";
import { FieldVariantContext } from "./fieldVariantContext";

/** The variant set by the nearest FieldVariantProvider, or `default`. */
export function useFieldVariant() {
  return useContext(FieldVariantContext);
}

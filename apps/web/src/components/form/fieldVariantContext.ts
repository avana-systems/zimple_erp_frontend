"use client";

import { createContext } from "react";

/**
 * How form fields look inside a form:
 * - `default`: mixed-case labels and 16px inputs (Create Account).
 * - `caps`: small uppercase grey labels, 14px inputs and borderless-fill dropdowns (Business Registration).
 */
export type FieldVariant = "default" | "caps";

export const FieldVariantContext = createContext<FieldVariant>("default");

/** Extra classes for a text input in the `caps` variant. */
export const CAPS_INPUT_CLASS = "pt-2 pb-[9px] text-sm leading-5 font-medium";

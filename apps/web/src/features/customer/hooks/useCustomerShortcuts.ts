"use client";

import { CUSTOMER_SHORTCUTS, type CustomerShortcutAction } from "@zimple/shared";
import { useShortcutKeys } from "@/lib/hooks/useShortcutKeys";

const NONE = [] as const;

/** Runs the handler for each Customer Master shortcut (F1, F2, Ctrl+S, F10, Esc, Ins), anywhere on the page. */
export function useCustomerShortcuts(handlers: Partial<Record<CustomerShortcutAction, () => void>>) {
  useShortcutKeys<CustomerShortcutAction>(NONE, CUSTOMER_SHORTCUTS, handlers);
}

"use client";

import { PURCHASE_EXTRA_SHORTCUTS, PURCHASE_SHORTCUTS, type PurchaseShortcutAction } from "@zimple/shared";
import { useShortcutKeys } from "@/lib/hooks/useShortcutKeys";

/** Runs the handler for each purchase hotkey (F1–F10, F3, Ins, Alt+S, Esc), anywhere on the page. */
export function usePurchaseShortcuts(handlers: Partial<Record<PurchaseShortcutAction, () => void>>) {
  useShortcutKeys<PurchaseShortcutAction>(PURCHASE_SHORTCUTS, PURCHASE_EXTRA_SHORTCUTS, handlers);
}

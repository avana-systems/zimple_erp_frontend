"use client";

import { ITEM_SHORTCUTS, type ItemShortcutAction } from "@zimple/shared";
import { useShortcutKeys } from "@/lib/hooks/useShortcutKeys";

const NONE = [] as const;

/** Runs the handler for each Item Master shortcut (F1, F2, Ctrl+S, F10, Esc, Ins), anywhere on the page. */
export function useItemShortcuts(handlers: Partial<Record<ItemShortcutAction, () => void>>) {
  useShortcutKeys<ItemShortcutAction>(NONE, ITEM_SHORTCUTS, handlers);
}

"use client";

import { POS_EXTRA_SHORTCUTS, POS_SHORTCUTS, type PosShortcutAction } from "@zimple/shared";
import { useShortcutKeys } from "@/lib/hooks/useShortcutKeys";

/** Runs the handler for each POS keyboard shortcut (POS_SHORTCUTS, then F3, Ins, Alt+S, Alt+P, Esc), anywhere on the page. */
export function usePosShortcuts(handlers: Partial<Record<PosShortcutAction, () => void>>) {
  useShortcutKeys<PosShortcutAction>(POS_SHORTCUTS, POS_EXTRA_SHORTCUTS, handlers);
}

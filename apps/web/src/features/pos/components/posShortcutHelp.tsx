import { POS_EXTRA_SHORTCUTS, POS_SHORTCUTS, POS_TEXT } from "@zimple/shared";
import { ShortcutHelp } from "./shortcutHelp";

/** F1 Help: every POS keyboard shortcut. */
export function PosShortcutHelp() {
  return <ShortcutHelp title={POS_TEXT.shortcutsTitle} shortcuts={[...POS_SHORTCUTS, ...POS_EXTRA_SHORTCUTS]} />;
}

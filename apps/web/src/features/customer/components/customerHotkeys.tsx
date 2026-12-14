import { CUSTOMER_SHORTCUTS, CUSTOMER_TEXT, type CustomerShortcutAction } from "@zimple/shared";
import { ShortcutHelp } from "@/features/pos/components/shortcutHelp";
import { toKeyLabel } from "@/lib/utils/toKeyLabel";

type CustomerHotkeysProps = { onAction: (action: CustomerShortcutAction) => void; helpOpen: boolean };

/** "F1 Help  F2 Search Customers  Ctrl+S Save  Esc Cancel" on the breadcrumb bar. */
export function CustomerHotkeys({ onAction, helpOpen }: CustomerHotkeysProps) {
  const chips = CUSTOMER_SHORTCUTS.filter((shortcut) => shortcut.action !== "new" && shortcut.action !== "save");
  return (
    <div className="relative flex flex-wrap items-center gap-3">
      {chips.map((shortcut) => (
        <button
          key={shortcut.action}
          type="button"
          aria-expanded={shortcut.action === "help" ? helpOpen : undefined}
          onClick={() => onAction(shortcut.action)}
          className="flex items-center gap-1.5 rounded px-1 text-2xs text-muted-foreground hover:text-foreground"
        >
          <span className="font-bold text-foreground">{toKeyLabel(shortcut)}</span>
          {shortcut.label}
        </button>
      ))}
      {helpOpen && <ShortcutHelp title={CUSTOMER_TEXT.shortcutsTitle} shortcuts={CUSTOMER_SHORTCUTS} className="right-0" />}
    </div>
  );
}

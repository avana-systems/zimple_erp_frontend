import { PURCHASE_EXTRA_SHORTCUTS, PURCHASE_SHORTCUTS, PURCHASE_TEXT, type PurchaseShortcutAction } from "@zimple/shared";
import { ShortcutHelp } from "@/features/pos/components/shortcutHelp";
import { cn } from "@/lib/utils/cn";

type PurchaseHotkeysProps = { onAction: (action: PurchaseShortcutAction) => void; helpOpen: boolean };

/** "Hotkeys:" box with a clickable chip per F-key; F2 Scan is highlighted and F10 Post filled. */
export function PurchaseHotkeys({ onAction, helpOpen }: PurchaseHotkeysProps) {
  return (
    <div className="relative flex max-w-md flex-wrap items-center gap-1 rounded-lg bg-secondary px-2 py-1.5">
      <span className="px-1 text-2xs font-semibold text-foreground">{PURCHASE_TEXT.hotkeys}:</span>
      {PURCHASE_SHORTCUTS.map((shortcut) => (
        <button
          key={shortcut.key}
          type="button"
          aria-expanded={shortcut.action === "help" ? helpOpen : undefined}
          onClick={() => onAction(shortcut.action)}
          className={cn(
            "rounded-md px-1.5 py-1 text-2xs font-semibold",
            shortcut.action === "post" && "bg-primary text-white hover:bg-primary-strong",
            shortcut.action === "scan" && "bg-white text-primary hover:bg-muted",
            shortcut.action !== "post" && shortcut.action !== "scan" && "bg-white text-foreground hover:bg-muted",
          )}
        >
          {shortcut.key} {shortcut.label}
        </button>
      ))}
      {helpOpen && <ShortcutHelp title={PURCHASE_TEXT.shortcutsTitle} shortcuts={[...PURCHASE_SHORTCUTS, ...PURCHASE_EXTRA_SHORTCUTS]} className="right-0" />}
    </div>
  );
}

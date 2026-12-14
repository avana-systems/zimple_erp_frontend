import { ITEM_SHORTCUTS, ITEM_TEXT, type ItemShortcutAction } from "@zimple/shared";
import { ShortcutHelp } from "@/features/pos/components/shortcutHelp";
import { toKeyLabel } from "@/lib/utils/toKeyLabel";
import { cn } from "@/lib/utils/cn";

type ItemHotkeysProps = { onAction: (action: ItemShortcutAction) => void; helpOpen: boolean };

/** The F1 Help, F2 Search Catalog, Ctrl+S, F10 Save and Esc Cancel chips; F10 is filled. */
export function ItemHotkeys({ onAction, helpOpen }: ItemHotkeysProps) {
  const chips = ITEM_SHORTCUTS.filter((shortcut) => shortcut.action !== "new");
  return (
    <div className="relative flex flex-wrap items-center gap-1 rounded-lg bg-secondary px-2 py-1.5">
      {chips.map((shortcut) => (
        <button
          key={shortcut.action}
          type="button"
          aria-expanded={shortcut.action === "help" ? helpOpen : undefined}
          onClick={() => onAction(shortcut.action)}
          className={cn(
            "rounded-md px-1.5 py-1 text-2xs font-semibold",
            shortcut.action === "save" ? "bg-primary text-white hover:bg-primary-strong" : "bg-white text-foreground hover:bg-muted",
          )}
        >
          {toKeyLabel(shortcut)} {shortcut.label}
        </button>
      ))}
      {helpOpen && <ShortcutHelp title={ITEM_TEXT.shortcutsTitle} shortcuts={ITEM_SHORTCUTS} className="right-0" />}
    </div>
  );
}

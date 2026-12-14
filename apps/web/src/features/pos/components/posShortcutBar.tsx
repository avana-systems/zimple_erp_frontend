import { POS_SHORTCUTS, type PosShortcutAction } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import { PosShortcutHelp } from "./posShortcutHelp";

/** Clickable keyboard-shortcut chips; the last one (Quick Pay) is highlighted. F1 toggles the help list. */
export function PosShortcutBar({ onAction, helpOpen }: { onAction: (action: PosShortcutAction) => void; helpOpen: boolean }) {
  return (
    <div className="relative flex flex-wrap gap-2">
      {POS_SHORTCUTS.map((shortcut, index) => {
        const primary = index === POS_SHORTCUTS.length - 1;
        return (
          <button
            key={shortcut.key}
            type="button"
            aria-expanded={shortcut.action === "help" ? helpOpen : undefined}
            onClick={() => onAction(shortcut.action)}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2 py-1 text-2xs font-semibold shadow-card",
              primary ? "bg-primary text-white hover:bg-primary-strong" : "bg-white text-foreground hover:bg-secondary",
            )}
          >
            <kbd className={cn("rounded px-1 font-sans text-3xs font-bold", primary ? "bg-white/20" : "bg-muted text-primary-strong")}>{shortcut.key}</kbd>
            {shortcut.label}
          </button>
        );
      })}
      {helpOpen && <PosShortcutHelp />}
    </div>
  );
}

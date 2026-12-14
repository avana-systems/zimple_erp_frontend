import { toKeyLabel } from "@/lib/utils/toKeyLabel";
import { PosKbd } from "./posKbd";

type Shortcut = { key: string; alt?: boolean; ctrl?: boolean; label: string };
type ShortcutHelpProps = { title: string; shortcuts: readonly Shortcut[]; className?: string };

/** F1 Help: a popover listing every keyboard shortcut of the screen. */
export function ShortcutHelp({ title, shortcuts, className = "left-0" }: ShortcutHelpProps) {
  return (
    <div role="dialog" aria-label={title} className={`absolute top-full z-30 mt-1 w-64 rounded-lg border border-border bg-white p-3 shadow-lg ${className}`}>
      <p className="mb-2 text-2xs font-semibold text-foreground">{title}</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-2xs">
        {shortcuts.map((shortcut) => (
          <div key={shortcut.key} className="contents">
            <dt>
              <PosKbd>{toKeyLabel(shortcut)}</PosKbd>
            </dt>
            <dd className="text-foreground">{shortcut.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

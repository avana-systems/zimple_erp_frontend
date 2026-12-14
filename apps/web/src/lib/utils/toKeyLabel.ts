/** A shortcut as printed on its key badge: Insert → "Ins", Escape → "Esc", Alt+s → "Alt+S", Ctrl+s → "Ctrl+S". */
export function toKeyLabel({ key, alt, ctrl }: { key: string; alt?: boolean; ctrl?: boolean }): string {
  const name = key === "Insert" ? "Ins" : key === "Escape" ? "Esc" : key.toUpperCase();
  return `${ctrl ? "Ctrl+" : ""}${alt ? "Alt+" : ""}${name}`;
}

"use client";

import { useEffect, useRef } from "react";

type ShortcutKey<A extends string> = { key: string; action: A; alt?: boolean; ctrl?: boolean };

/** The action for a key press: F-keys from `shortcuts`, then `extras` (Ctrl/Cmd + letter, Alt + letter matched on event.code, or a plain key). */
function toAction<A extends string>(event: KeyboardEvent, shortcuts: readonly ShortcutKey<A>[], extras: readonly ShortcutKey<A>[]): A | undefined {
  const fKey = shortcuts.find((shortcut) => shortcut.key === event.key);
  if (fKey && !event.altKey) return fKey.action;
  // With Alt held, macOS changes event.key (Option+S → ß), so match letters on event.code.
  const extra = extras.find((shortcut) => {
    if (shortcut.ctrl) return (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === shortcut.key;
    if (shortcut.alt) return event.altKey && event.code === `Key${shortcut.key.toUpperCase()}`;
    return !event.altKey && !event.ctrlKey && !event.metaKey && event.key === shortcut.key;
  });
  return extra?.action;
}

/** Runs the handler for each keyboard shortcut, anywhere on the page. */
export function useShortcutKeys<A extends string>(
  shortcuts: readonly ShortcutKey<A>[],
  extras: readonly ShortcutKey<A>[],
  handlers: Partial<Record<A, () => void>>,
) {
  // Latest handlers without re-binding the listener on every render.
  const latest = useRef(handlers);
  useEffect(() => {
    latest.current = handlers;
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const action = toAction(event, shortcuts, extras);
      const handler = action && latest.current[action];
      if (!handler) return;
      event.preventDefault();
      handler();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcuts, extras]);
}

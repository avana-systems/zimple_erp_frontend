import { POS_ELEMENT_IDS } from "./posElementIds";

/** Scrolls to Fast Pick and focuses its first item tile (Alt+P). */
export function focusFastPick(): void {
  const panel = document.getElementById(POS_ELEMENT_IDS.fastPick);
  panel?.scrollIntoView({ behavior: "smooth", block: "center" });
  panel?.querySelector<HTMLButtonElement>("[role=tabpanel] button")?.focus({ preventScroll: true });
}

import type { ItemImageView } from "@zimple/shared";

/** The view a new pack shot is filed under: front first, then back, then other. */
export function nextImageView(taken: ItemImageView[]): ItemImageView {
  if (!taken.includes("front")) return "front";
  if (!taken.includes("back")) return "back";
  return "other";
}

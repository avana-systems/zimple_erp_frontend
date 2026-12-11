import { createCn } from "cn/config";

/**
 * Merges Tailwind class names, resolving conflicts (used by shadcn/ui components).
 * Knows this app's own text sizes and shadow from globals.css, so e.g. `text-label` and
 * `text-muted-foreground` are kept together instead of one overriding the other.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["3xs", "2xs", "label", "overline", "body-sm", "heading-sm"] }],
      shadow: [{ shadow: ["card"] }],
    },
  },
});

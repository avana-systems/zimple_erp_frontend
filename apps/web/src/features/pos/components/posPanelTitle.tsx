import type { ReactNode } from "react";

/** Icon + title (with an optional hint icon) on the left, an optional badge or action on the right: the top line of each POS panel. */
export function PosPanelTitle({ icon, title, titleAside, aside }: { icon?: ReactNode; title: string; titleAside?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="flex items-center gap-1.5 font-heading text-sm leading-5 font-semibold text-foreground">
        {icon && (
          <span aria-hidden className="text-primary">
            {icon}
          </span>
        )}
        {title}
        {titleAside}
      </h2>
      {aside}
    </div>
  );
}

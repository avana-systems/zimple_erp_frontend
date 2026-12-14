import type { ReactNode } from "react";
import { Panel } from "@/components/layout/panel";

type CustomerSectionProps = { number: string; title: string; aside: ReactNode; children: ReactNode };

/** "01  Customer Profile & Classification" card with the grey note on the right. */
export function CustomerSection({ number, title, aside, children }: CustomerSectionProps) {
  return (
    <Panel className="flex flex-col">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-muted px-4 py-3">
        <h2 className="flex items-center gap-2 font-heading text-sm leading-5 font-semibold text-foreground">
          <span className="rounded bg-muted px-1.5 py-0.5 text-3xs font-bold text-primary">{number}</span>
          {title}
        </h2>
        <span className="text-3xs font-semibold text-muted-foreground">{aside}</span>
      </header>
      <div className="flex flex-col gap-4 px-4 py-4">{children}</div>
    </Panel>
  );
}

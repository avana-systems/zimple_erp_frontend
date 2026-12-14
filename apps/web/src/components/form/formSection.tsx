import type { ReactNode } from "react";
import { Panel } from "@/components/layout/panel";
import { Pill, type Tone } from "@/components/layout/pill";

type FormSectionProps = {
  number: string;
  icon: ReactNode;
  title: string;
  hint: string;
  badge?: { label: string; tone: Tone };
  children: ReactNode;
};

/** A numbered form card ("01 Basic & Identity Information") with its hint line and badge. */
export function FormSection({ number, icon, title, hint, badge, children }: FormSectionProps) {
  return (
    <Panel className="flex flex-col">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-muted px-5 py-4">
        <div className="flex items-start gap-3">
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
            {icon}
          </span>
          <div className="flex flex-col gap-0.5">
            <h2 className="font-heading text-sm leading-5 font-semibold text-foreground">
              <span className="mr-1.5 text-primary">{number}.</span>
              {title}
            </h2>
            <p className="text-2xs text-muted-foreground">{hint}</p>
          </div>
        </div>
        {badge && <Pill tone={badge.tone}>{badge.label}</Pill>}
      </header>
      <div className="flex flex-col gap-4 px-5 py-4">{children}</div>
    </Panel>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type PanelHeaderProps = { icon: ReactNode; title: string; subtitle: string; actions?: ReactNode; titleClassName?: string };

/** Icon, Plus Jakarta title, grey subtitle and optional actions on the right. */
export function PanelHeader({ icon, title, subtitle, actions, titleClassName }: PanelHeaderProps) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3 p-3 pb-4">
      <div className="flex items-start gap-2">
        <span className="mt-1 shrink-0">{icon}</span>
        <div>
          <h2 className={cn("font-heading text-lg leading-6 font-semibold tracking-[-0.3px] text-foreground", titleClassName)}>{title}</h2>
          <p className="text-xs leading-4 text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}

import type { ReactNode } from "react";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { KpiBadge } from "../lib/dashboardTypes";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";

type KpiCardProps = {
  title: string;
  badge?: KpiBadge;
  value: string;
  valueClassName?: string;
  caption: string;
  captionClassName?: string;
  children: ReactNode;
};

/** One KPI: uppercase title with a badge, big figure, caption, and a light details box. */
export function KpiCard({ title, badge, value, valueClassName, caption, captionClassName, children }: KpiCardProps) {
  return (
    <Panel className="flex flex-col gap-3 p-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="max-w-[130px] text-overline font-semibold text-muted-foreground uppercase">{title}</h3>
        {badge && (
          <Pill tone={badge.tone} rounded={badge.tone === "mint" ? "full" : "sm"} className="max-w-24 text-left">
            {badge.trend && <TrendingUp aria-hidden className="size-3" />}
            {badge.text}
          </Pill>
        )}
      </div>
      <div className="py-1">
        <p className={cn("font-heading text-[32px] leading-10 font-bold tracking-[-0.8px] text-foreground", valueClassName)}>{value}</p>
        <p className={cn("text-xs leading-4 text-muted-foreground", captionClassName)}>{caption}</p>
      </div>
      <div className="mt-auto flex flex-col gap-1.5 rounded-lg bg-secondary p-2">{children}</div>
    </Panel>
  );
}

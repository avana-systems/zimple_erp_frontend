import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { CUSTOMER_TEXT } from "@zimple/shared";
import { Panel } from "@/components/layout/panel";

/** Breadcrumb "Customer Management › Customer Master Directory › Create & Edit Customer"; hotkeys on the right. */
export function CustomerSessionBar({ hotkeys }: { hotkeys: ReactNode }) {
  return (
    <Panel className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-2xs font-medium text-muted-foreground">
        {CUSTOMER_TEXT.breadcrumbModule}
        <ChevronRight aria-hidden className="size-3" />
        {CUSTOMER_TEXT.breadcrumbDirectory}
        <ChevronRight aria-hidden className="size-3" />
        <span className="font-semibold text-primary">{CUSTOMER_TEXT.breadcrumbPage}</span>
      </nav>
      {hotkeys}
    </Panel>
  );
}

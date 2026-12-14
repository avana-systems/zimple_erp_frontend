import { CUSTOMER_DIRECTORY_TABS, type CustomerDirectoryTab } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import type { CustomerSummary } from "@/services/customerService";

type CustomerDirectoryTabsProps = { summary: CustomerSummary | undefined; selected: CustomerDirectoryTab; onSelect: (tab: CustomerDirectoryTab) => void };

/** 2×2 grid: All Customers, B2B Wholesale, B2C Retail, Credit Active, each with its count. */
export function CustomerDirectoryTabs({ summary, selected, onSelect }: CustomerDirectoryTabsProps) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {CUSTOMER_DIRECTORY_TABS.map((tab) => {
        const active = tab.key === selected;
        return (
          <button
            key={tab.key}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(tab.key)}
            className={cn(
              "flex items-center justify-between gap-1 rounded-md px-2 py-1.5 text-3xs font-semibold",
              active ? "bg-primary text-white" : "bg-secondary text-foreground hover:bg-muted",
            )}
          >
            {tab.label}
            <span className={cn(active ? "text-white/80" : tab.key === "credit_active" ? "text-primary" : "text-muted-foreground")}>
              {summary ? summary[tab.key].toLocaleString("en-IN") : "…"}
            </span>
          </button>
        );
      })}
    </div>
  );
}

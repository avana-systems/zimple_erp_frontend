import { BadgeCheck, CalendarDays, Download, FileSpreadsheet, Store, Zap } from "lucide-react";
import { OPERATIONS_BAR } from "../data/dashboardMock";
import { FilterButton } from "./filterButton";
import { Panel } from "./panel";

/** Branch and period filters, live sync status, and compliance/quick-action buttons. */
export function OperationsBar() {
  const { operations, period, sync, eWayCompliance, gstr1 } = OPERATIONS_BAR;

  return (
    <Panel className="flex flex-wrap items-start justify-between gap-4 p-3">
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap gap-6">
          <FilterButton icon={<Store aria-hidden className="size-4 text-muted-foreground" />} {...operations} />
          <FilterButton icon={<CalendarDays aria-hidden className="size-4 text-muted-foreground" />} {...period} />
        </div>
        <span className="flex items-center gap-2 rounded-lg bg-mint/40 px-3 py-1.5">
          <span aria-hidden className="size-2 rounded-full bg-success" />
          <span className="text-xs leading-4 font-semibold text-mint-foreground">{sync.label}</span>
          <span className="text-label font-semibold text-success-strong">{sync.time}</span>
        </span>
      </div>

      <div className="flex flex-col items-start gap-2.5">
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs leading-4 font-semibold text-success">
            <BadgeCheck aria-hidden className="size-3.5" />
            {eWayCompliance}
          </span>
          <span className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-xs leading-4 font-medium text-foreground">
            <FileSpreadsheet aria-hidden className="size-3.5" />
            {gstr1.label}
            <span className="rounded bg-primary-strong px-1.5 text-[10px] leading-4 font-bold text-white">{gstr1.month}</span>
          </span>
          <button type="button" className="flex items-center gap-1.5 rounded-lg bg-surface-soft px-3 py-1.5 text-xs leading-4 font-medium text-foreground hover:bg-muted">
            <Download aria-hidden className="size-3" />
            Export MIS
          </button>
        </div>
        <button type="button" className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-xs leading-4 font-medium text-white shadow-card hover:bg-primary-strong">
          <Zap aria-hidden className="size-3.5" />
          Fast Action Hub
        </button>
      </div>
    </Panel>
  );
}

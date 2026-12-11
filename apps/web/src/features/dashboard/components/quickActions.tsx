import type { LucideIcon } from "lucide-react";
import { ClipboardCheck, MonitorSmartphone, ScanBarcode, Truck } from "lucide-react";
import { QUICK_ACTIONS } from "../data/dashboardMock";
import { Panel } from "./panel";

const ICONS: Record<(typeof QUICK_ACTIONS)[number]["id"], { icon: LucideIcon; color: string }> = {
  pos: { icon: MonitorSmartphone, color: "text-primary" },
  audit: { icon: ScanBarcode, color: "text-success" },
  voucher: { icon: ClipboardCheck, color: "text-caution" },
  eway: { icon: Truck, color: "text-muted-foreground" },
};

/** 2×2 grid of shortcut tiles. */
export function QuickActions() {
  return (
    <Panel className="p-3">
      <h2 className="pb-3 text-overline font-semibold text-muted-foreground uppercase">Operational Quick Actions</h2>
      <div className="grid grid-cols-2 gap-2">
        {QUICK_ACTIONS.map(({ id, title, subtitle }) => {
          const { icon: Icon, color } = ICONS[id];
          return (
            <button key={id} type="button" className="flex flex-col items-center gap-1 rounded-lg bg-secondary px-2 py-4 text-center hover:bg-muted">
              <Icon aria-hidden className={`size-5 ${color}`} />
              <span className="text-body-sm font-semibold text-foreground">{title}</span>
              <span className="text-2xs text-muted-foreground">{subtitle}</span>
            </button>
          );
        })}
      </div>
    </Panel>
  );
}

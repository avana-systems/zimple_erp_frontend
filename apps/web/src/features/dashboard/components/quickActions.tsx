import type { LucideIcon } from "lucide-react";
import { ClipboardCheck, MonitorSmartphone, ScanBarcode, Truck } from "lucide-react";
import Link from "next/link";
import { QUICK_ACTION_ITEMS } from "../lib/quickActionItems";
import { Panel } from "@/components/layout/panel";

const ICONS: Record<(typeof QUICK_ACTION_ITEMS)[number]["id"], { icon: LucideIcon; color: string }> = {
  pos: { icon: MonitorSmartphone, color: "text-primary" },
  audit: { icon: ScanBarcode, color: "text-success" },
  voucher: { icon: ClipboardCheck, color: "text-caution" },
  eway: { icon: Truck, color: "text-muted-foreground" },
};

const TILE = "flex flex-col items-center gap-1 rounded-lg bg-secondary px-2 py-4 text-center hover:bg-muted";

/** 2×2 grid of shortcut tiles; a tile links to its module once that page exists. */
export function QuickActions() {
  return (
    <Panel className="p-3">
      <h2 className="pb-3 text-overline font-semibold text-muted-foreground uppercase">Operational Quick Actions</h2>
      <div className="grid grid-cols-2 gap-2">
        {QUICK_ACTION_ITEMS.map(({ id, title, subtitle, href }) => {
          const { icon: Icon, color } = ICONS[id];
          const content = (
            <>
              <Icon aria-hidden className={`size-5 ${color}`} />
              <span className="text-body-sm font-semibold text-foreground">{title}</span>
              <span className="text-2xs text-muted-foreground">{subtitle}</span>
            </>
          );
          return href ? (
            <Link key={id} href={href} className={TILE}>
              {content}
            </Link>
          ) : (
            <button key={id} type="button" className={TILE}>
              {content}
            </button>
          );
        })}
      </div>
    </Panel>
  );
}

import { Archive, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { STOCK_WARNINGS } from "../data/dashboardMock";
import { Panel } from "./panel";
import { PanelHeader } from "./panelHeader";
import { Pill } from "./pill";

/** SKUs below their safety stock, each with a Reorder PO button. */
export function StockWarnings() {
  return (
    <Panel className="pb-3">
      <PanelHeader
        icon={<Archive aria-hidden className="size-5 text-destructive" />}
        title="Stock Buffer Warnings"
        subtitle="Items breaching Safety Thresholds"
        titleClassName="text-base"
        actions={<Pill tone="danger">{STOCK_WARNINGS.count}</Pill>}
      />
      <ul className="flex flex-col gap-3 px-3">
        {STOCK_WARNINGS.items.map((item) => {
          const critical = item.level === "Critical";
          return (
            <li key={item.sku} className="flex flex-col gap-2.5 rounded-lg bg-secondary p-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-heading text-heading-sm font-semibold text-foreground">{item.name}</p>
                  <p className="text-2xs text-muted-foreground">{item.sku}</p>
                </div>
                <Pill tone={critical ? "danger" : "caution"}>{item.level}</Pill>
              </div>
              <dl className="grid grid-cols-3 rounded-md bg-white py-2 text-center">
                {[
                  ["On Hand", item.onHand, critical ? "text-destructive" : "text-caution"],
                  ["Min Buffer", item.minBuffer, "text-foreground"],
                  ["Lead Time", item.leadTime, "text-foreground"],
                ].map(([label, value, tone]) => (
                  <div key={label}>
                    <dt className="text-[10px] leading-4 tracking-[0.3px] text-muted-foreground uppercase">{label}</dt>
                    <dd className={cn("text-body-sm font-semibold", tone)}>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex items-center justify-between gap-2">
                <p className="text-2xs font-semibold text-muted-foreground">{item.supplier}</p>
                <button type="button" className="flex items-center gap-1 rounded bg-primary px-2.5 py-1 text-2xs font-semibold text-white hover:bg-primary-strong">
                  <ShoppingCart aria-hidden className="size-3" />
                  Reorder PO
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

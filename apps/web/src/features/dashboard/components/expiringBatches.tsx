import { Hourglass, Tag, Truck } from "lucide-react";
import { EXPIRING_BATCHES } from "../data/dashboardMock";
import { Panel } from "./panel";
import { PanelHeader } from "./panelHeader";
import { Pill } from "./pill";

/** Batches expiring in 30–60 days with a clearance action for each. */
export function ExpiringBatches() {
  return (
    <Panel className="pb-3">
      <PanelHeader
        icon={<Hourglass aria-hidden className="size-5 text-caution" />}
        title="Expiring Batches (30–60d)"
        subtitle="Fast-track clearance & liquidation"
        titleClassName="text-base"
        actions={<span className="text-2xs font-bold text-destructive">{EXPIRING_BATCHES.atRisk}</span>}
      />
      <ul className="flex flex-col gap-2.5 px-3">
        {EXPIRING_BATCHES.items.map((item) => (
          <li key={item.batch} className="flex flex-col gap-1.5 rounded-lg bg-secondary p-2.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-body-sm font-semibold text-foreground">{item.name}</p>
              <Pill tone={item.urgent ? "danger" : "caution"}>{item.expires}</Pill>
            </div>
            <div className="grid grid-cols-3 text-2xs text-muted-foreground">
              <span>
                Batch: <strong className="font-bold text-foreground">{item.batch}</strong>
              </span>
              <span>
                MRP: <strong className="font-bold text-foreground">{item.mrp}</strong>
              </span>
              <span className="text-right">
                Stock: <strong className={item.urgent ? "font-bold text-destructive" : "font-bold text-foreground"}>{item.stock}</strong>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 text-2xs font-semibold">
              <span className={item.note.kind === "discount" ? "flex items-center gap-1 text-caution" : "flex items-center gap-1 text-success"}>
                {item.note.kind === "discount" ? <Tag aria-hidden className="size-3" /> : <Truck aria-hidden className="size-3" />}
                {item.note.text}
              </span>
              <a href="#" className="text-primary hover:underline">
                {item.action}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

import { TriangleAlert } from "lucide-react";
import { ITC_ALERT } from "../data/dashboardMock";
import { Panel } from "./panel";

/** Orange-flagged GST compliance notice with a resolve button and GSTR-3B status. */
export function ItcAlert() {
  return (
    <Panel className="flex flex-wrap items-center justify-between gap-3 px-3 py-2">
      <div role="alert" className="flex items-center gap-3">
        <span className="flex h-7 w-6 shrink-0 items-center justify-center rounded-lg bg-caution-soft">
          <TriangleAlert aria-hidden className="size-4 text-caution" />
        </span>
        <div>
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-heading text-heading-sm font-semibold text-foreground">{ITC_ALERT.title}</span>
            <span className="text-[13px] leading-[18px] text-muted-foreground">{ITC_ALERT.message}</span>
            <span className="text-base leading-6 font-semibold text-destructive">{ITC_ALERT.amount}</span>
          </p>
          <p className="text-xs leading-4 text-muted-foreground">{ITC_ALERT.detail}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="w-[130px] rounded bg-muted px-4 py-1 text-label font-semibold text-primary-strong hover:bg-border">
          {ITC_ALERT.action}
        </button>
        <span className="w-[136px] rounded bg-secondary px-2 py-1 text-[11px] leading-[16.5px] text-muted-foreground">
          {ITC_ALERT.gstr3b.label} <strong className="font-bold text-success">{ITC_ALERT.gstr3b.status}</strong>
        </span>
      </div>
    </Panel>
  );
}

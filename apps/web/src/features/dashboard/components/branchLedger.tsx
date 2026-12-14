"use client";

import { Network } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import { Panel } from "@/components/layout/panel";
import { Pill } from "@/components/layout/pill";
import { useDashboardLocations } from "../hooks/useDashboardLocations";
import { formatAmountShort } from "../lib/formatAmountShort";
import { toPanelMessage } from "../lib/toPanelMessage";
import { DailyTargetCell } from "./dailyTargetCell";
import { PanelHeader } from "./panelHeader";
import { PanelMessage } from "./panelMessage";
import { TableHeading } from "./tableHeading";

/** Per-location target, revenue, tax, stock turn, dues and health, from GET /dashboard/locations. */
export function BranchLedger() {
  const query = useDashboardLocations();
  const locations = query.data?.locations ?? [];

  return (
    <Panel>
      <PanelHeader
        icon={<Network aria-hidden className="size-5 text-primary" />}
        title="Multi-Entity & Depot Performance Ledger"
        subtitle="Real-time daily telemetry across registered warehouse locations"
        actions={
          <>
            {query.data && <span className="rounded bg-mint/40 px-2 py-0.5 text-2xs font-semibold text-success">{DASHBOARD_TEXT.branchCount(locations.length)}</span>}
            <a href="#" className="text-xs leading-4 font-medium text-primary hover:underline">
              View Branch MIS
            </a>
          </>
        }
      />
      {locations.length === 0 ? (
        <PanelMessage>{toPanelMessage(query, DASHBOARD_TEXT.noLocations)}</PanelMessage>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-secondary">
              <tr>
                <TableHeading>Location / GSTIN</TableHeading>
                <TableHeading>Daily Target</TableHeading>
                <TableHeading className="text-right">Revenue (MTD)</TableHeading>
                <TableHeading className="text-right">Tax (GST)</TableHeading>
                <TableHeading className="text-center">Stock Turn</TableHeading>
                <TableHeading className="text-right">Outstanding</TableHeading>
                <TableHeading className="text-center">Health</TableHeading>
              </tr>
            </thead>
            <tbody>
              {locations.map((location) => (
                <tr key={location.location_master_id} className="align-middle">
                  <td className="px-3 py-3">
                    <div className="flex items-start gap-2">
                      <span className="text-body-sm font-semibold text-foreground">{location.location_name}</span>
                      {location.location_type_name && (
                        <span className="mt-0.5 rounded bg-secondary px-1.5 py-px text-[10px] leading-[14px] font-bold text-muted-foreground uppercase">
                          {location.location_type_name}
                        </span>
                      )}
                    </div>
                    <p className="text-2xs text-muted-foreground">
                      {[location.gstin, location.state_name && `${location.state_name}${location.state_code ? ` ${location.state_code}` : ""}`].filter(Boolean).join(" • ")}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <DailyTargetCell location={location} />
                  </td>
                  <td className="px-3 py-3 text-right text-[13px] font-bold text-foreground">{formatAmountShort(location.net_mtd)}</td>
                  <td className="px-3 py-3 text-right text-[13px] text-muted-foreground">{formatAmountShort(location.gst_mtd)}</td>
                  <td className={cn("px-3 py-3 text-center text-[13px] font-medium", location.health === "optimal" ? "text-success" : "text-muted-foreground")}>
                    {location.stock_turn === null ? DASHBOARD_TEXT.notAvailable : `${location.stock_turn}x`}
                  </td>
                  <td className={cn("px-3 py-3 text-right text-[13px] font-semibold", location.health === "review_target" && Number(location.outstanding) > 0 ? "text-destructive" : "text-foreground")}>
                    {formatAmountShort(location.outstanding)}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {location.health === "optimal" && <Pill tone="mint" rounded="full" className="px-2.5 py-1">{DASHBOARD_TEXT.optimal}</Pill>}
                    {location.health === "review_target" && (
                      <Pill tone="caution" rounded="full" className="w-[90px] justify-center px-3 py-1.5 text-center leading-4">{DASHBOARD_TEXT.reviewTarget}</Pill>
                    )}
                    {location.health === "no_target" && <Pill tone="soft" rounded="full" className="px-2.5 py-1 whitespace-nowrap">{DASHBOARD_TEXT.noTarget}</Pill>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

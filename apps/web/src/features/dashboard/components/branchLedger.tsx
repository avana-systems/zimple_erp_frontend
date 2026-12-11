import { Network } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { BRANCHES } from "../data/dashboardMock";
import { Panel } from "./panel";
import { PanelHeader } from "./panelHeader";
import { TableHeading } from "./tableHeading";
import { Pill } from "./pill";

/** Per-branch target, revenue, tax, stock turn, dues and health. */
export function BranchLedger() {
  return (
    <Panel>
      <PanelHeader
        icon={<Network aria-hidden className="size-5 text-primary" />}
        title="Multi-Entity & Depot Performance Ledger"
        subtitle="Real-time daily telemetry across registered warehouse locations"
        actions={
          <>
            <span className="rounded bg-mint/40 px-2 py-0.5 text-2xs font-semibold text-success">All Warehouses Online</span>
            <a href="#" className="text-xs leading-4 font-medium text-primary hover:underline">
              View Branch MIS
            </a>
          </>
        }
      />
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
            {BRANCHES.map((branch) => (
              <tr key={branch.gstin} className="align-middle">
                <td className="px-3 py-3">
                  <div className="flex items-start gap-2">
                    <span className="text-body-sm font-semibold text-foreground">{branch.name}</span>
                    <span className={cn("mt-0.5 rounded px-1.5 py-px text-[10px] leading-[14px] font-bold", branch.region === "NORTH" ? "bg-muted text-primary-strong" : "bg-secondary text-muted-foreground")}>
                      {branch.region}
                    </span>
                  </div>
                  <p className="text-2xs text-muted-foreground">
                    {branch.gstin} • {branch.state}
                  </p>
                </td>
                <td className="px-3 py-3">
                  <p className="text-body-sm text-foreground">{branch.target}</p>
                  <p className={cn("max-w-24 text-2xs font-semibold", branch.onTrack ? "text-success" : "text-caution")}>{branch.achieved}</p>
                </td>
                <td className="px-3 py-3 text-right text-[13px] font-bold text-foreground">{branch.revenue}</td>
                <td className="px-3 py-3 text-right text-[13px] text-muted-foreground">{branch.tax}</td>
                <td className={cn("px-3 py-3 text-center text-[13px] font-medium", branch.health === "optimal" ? "text-success" : "text-muted-foreground")}>{branch.stockTurn}</td>
                <td className={cn("px-3 py-3 text-right text-[13px] font-semibold", branch.outstandingHigh ? "text-destructive" : "text-foreground")}>{branch.outstanding}</td>
                <td className="px-3 py-3 text-center">
                  {branch.health === "optimal" ? (
                    <Pill tone="mint" rounded="full" className="px-2.5 py-1">Optimal</Pill>
                  ) : (
                    <Pill tone="caution" rounded="full" className="w-[90px] justify-center px-3 py-1.5 text-center leading-4">Review Target</Pill>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

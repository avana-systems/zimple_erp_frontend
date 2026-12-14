"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { DASHBOARD_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";
import { toApiError } from "@/services/toApiError";
import type { DashboardLocation } from "@/services/dashboardService";
import { useSetDailyTarget } from "../hooks/useSetDailyTarget";
import { formatAmountShort } from "../lib/formatAmountShort";

/** Daily Target cell: the target and achievement, with an inline editor (PUT …/daily-target). Empty input clears it. */
export function DailyTargetCell({ location }: { location: DashboardLocation }) {
  const [draft, setDraft] = useState<string | null>(null);
  const save = useSetDailyTarget();
  const target = location.daily_sales_target;

  const submit = () => {
    const value = draft?.trim() ?? "";
    save.mutate(
      { locationId: location.location_master_id, target: value ? Number(value).toFixed(2) : null },
      { onSuccess: () => setDraft(null) },
    );
  };

  if (draft !== null) {
    return (
      <form
        className="flex flex-col gap-1"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <input
          autoFocus
          type="number"
          min={0}
          step="0.01"
          value={draft}
          placeholder={DASHBOARD_TEXT.targetPlaceholder}
          aria-label={`${DASHBOARD_TEXT.targetPlaceholder} – ${location.location_name}`}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setDraft(null)}
          className="w-28 rounded border border-border bg-white px-2 py-1 text-body-sm"
        />
        <span className="flex gap-2 text-2xs font-semibold">
          <button type="submit" disabled={save.isPending} className="text-primary hover:underline disabled:opacity-50">
            {DASHBOARD_TEXT.save}
          </button>
          <button type="button" onClick={() => setDraft(null)} className="text-muted-foreground hover:underline">
            {DASHBOARD_TEXT.cancel}
          </button>
        </span>
        {save.isError && <span role="alert" className="max-w-32 text-2xs text-destructive">{toApiError(save.error).message}</span>}
      </form>
    );
  }

  return (
    <button type="button" onClick={() => setDraft(target ? String(Number(target)) : "")} className="group text-left">
      <span className="flex items-center gap-1 text-body-sm whitespace-nowrap text-foreground">
        {target ? DASHBOARD_TEXT.perDay(formatAmountShort(target)) : DASHBOARD_TEXT.noTarget}
        <Pencil aria-hidden className="size-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
      </span>
      {location.achievement_pct !== null ? (
        <span className={cn("block max-w-24 text-2xs font-semibold", location.health === "optimal" ? "text-success" : "text-caution")}>
          {DASHBOARD_TEXT.achieved(location.achievement_pct)}
        </span>
      ) : (
        <span className="block text-2xs font-semibold text-primary">{DASHBOARD_TEXT.setTarget}</span>
      )}
    </button>
  );
}

"use client";

import { FOOTER_TEXT } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { useBusinessOverview } from "@/features/dashboard/hooks/useBusinessOverview";
import { formatSyncTime } from "@/features/dashboard/lib/formatSyncTime";

/** Last GST portal sync time, or "not connected". */
export function FooterSyncStatus() {
  const { data, isPending } = useBusinessOverview();
  if (isPending) return null;
  const syncedAt = data?.compliance.gsp.last_synced_at ?? null;
  return (
    <>
      <span aria-hidden className={cn("size-2 rounded-full", syncedAt ? "bg-success" : "bg-caution")} />
      {syncedAt ? FOOTER_TEXT.synced(formatSyncTime(syncedAt)) : FOOTER_TEXT.notConnected}
    </>
  );
}

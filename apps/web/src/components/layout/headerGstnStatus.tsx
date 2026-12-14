"use client";

import { HEADER_TEXT } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { useBusinessOverview } from "@/features/dashboard/hooks/useBusinessOverview";
import { Skeleton } from "./skeleton";

/** Green when the GST portal (GSP) has synced, amber otherwise. */
export function HeaderGstnStatus() {
  const { data, isPending } = useBusinessOverview();
  if (isPending) return <Skeleton className="h-5 w-40 rounded-full" />;
  const synced = !!data?.compliance.gsp.last_synced_at;
  return (
    <span className={cn("flex items-center gap-1 rounded-full px-2 py-1 text-label font-semibold", synced ? "bg-success-soft text-mint-foreground" : "bg-caution-soft text-caution")}>
      <span aria-hidden className={cn("size-1.5 rounded-full", synced ? "bg-success" : "bg-caution")} />
      {synced ? HEADER_TEXT.gstnSynced : HEADER_TEXT.gstnNotConnected}
    </span>
  );
}

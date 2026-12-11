"use client";

import { ChevronDown, Warehouse } from "lucide-react";
import { HEADER_TEXT } from "@/lib/constants";
import { useCurrentBusiness } from "@/features/session/hooks/useCurrentBusiness";
import { Skeleton } from "./skeleton";

/** Business switcher button: current business name and city. */
export function HeaderBusinessSwitcher() {
  const { data: business, isPending } = useCurrentBusiness();
  const place = [business?.city, business?.state_code && `${HEADER_TEXT.state} ${business.state_code}`].filter(Boolean).join(" · ");

  return (
    <button type="button" className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1.5 text-left">
      <Warehouse aria-hidden className="size-4 text-muted-foreground" />
      <span className="flex max-w-[210px] flex-col gap-0.5">
        {isPending ? (
          <>
            <Skeleton className="h-3 w-36" />
            <Skeleton className="h-2.5 w-20" />
          </>
        ) : (
          <>
            <span className="truncate text-label font-semibold text-foreground">
              {business?.business_name ?? HEADER_TEXT.businessUnavailable}
            </span>
            {place && <span className="truncate text-[10px] leading-[10px] text-muted-foreground">{place}</span>}
          </>
        )}
      </span>
      <ChevronDown aria-hidden className="size-3.5 text-muted-foreground" />
    </button>
  );
}

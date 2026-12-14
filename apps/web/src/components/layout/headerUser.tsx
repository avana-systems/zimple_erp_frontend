"use client";

import { HEADER_TEXT } from "@/lib/constants";
import { useMe } from "@/features/session/hooks/useMe";
import { getInitials } from "@/lib/utils/getInitials";
import { Skeleton } from "./skeleton";

/** Signed-in user: initials avatar and name. */
export function HeaderUser() {
  const { data, isPending } = useMe();
  const name = data ? [data.owner.first_name, data.owner.last_name].filter(Boolean).join(" ") : "";

  return (
    <div className="flex items-center gap-1.5">
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary-strong"
      >
        {name ? getInitials(name) : null}
      </span>
      <span className="flex flex-col gap-0.5">
        {isPending ? (
          <Skeleton className="h-3 w-24" />
        ) : (
          <span className="text-xs leading-4 font-semibold text-foreground">{name || HEADER_TEXT.userUnavailable}</span>
        )}
      </span>
    </div>
  );
}

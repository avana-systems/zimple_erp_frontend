"use client";

import { HEADER_TEXT } from "@/lib/constants";
import { useBusinessGstin } from "@/features/session/hooks/useBusinessGstin";
import { Skeleton } from "./skeleton";

/** "GSTIN: 27ABCDE1234F1Z0" (or "Not registered") in the surrounding text style; used in the header and footer. */
export function GstinText() {
  const { data: gstin, isPending } = useBusinessGstin();
  if (isPending) return <Skeleton className="h-3 w-32" />;
  return (
    <span>
      {HEADER_TEXT.gstin}: {gstin ?? HEADER_TEXT.gstinNotRegistered}
    </span>
  );
}

import { cn } from "@/lib/utils/cn";

/** Grey pulsing placeholder shown while data loads. */
export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block animate-pulse rounded bg-muted", className)} />;
}

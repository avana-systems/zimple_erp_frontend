import { Check, Lock } from "lucide-react";
import { TRUST_BADGES } from "@/lib/constants";

/** Security and compliance badges under the card. */
export function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 text-[11px] leading-[16.5px] font-semibold tracking-[0.275px] text-white/90">
      <span className="flex items-center gap-1.5">
        <Lock className="size-3.5" aria-hidden />
        {TRUST_BADGES[0]}
      </span>
      <span className="flex items-center gap-1.5">
        <Check className="size-3.5" aria-hidden />
        {TRUST_BADGES[1]}
      </span>
    </div>
  );
}

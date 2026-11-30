import { Check, ShieldCheck } from "lucide-react";
import { TRUST_BADGES } from "@/lib/constants";

/** Security and compliance badges under the card. */
export function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 text-xs leading-4 text-white/80">
      <span className="flex items-center gap-1">
        <ShieldCheck className="size-4 fill-emerald-200 text-teal-700" aria-hidden />
        {TRUST_BADGES[0]}
      </span>
      <span className="flex items-center gap-1">
        <Check className="size-4 text-emerald-200" aria-hidden />
        {TRUST_BADGES[1]}
      </span>
    </div>
  );
}

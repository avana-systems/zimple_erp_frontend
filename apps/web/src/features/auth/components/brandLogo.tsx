import Link from "next/link";
import { APP_TAGLINE, BRAND_MARK, ROUTES } from "@/lib/constants";

/** "L." badge with the LokaERP wordmark and tagline. */
export function BrandLogo() {
  return (
    <Link href={ROUTES.createAccount} className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-white text-xl leading-7 font-bold tracking-[-0.5px] text-teal-600 shadow-sm">
        {BRAND_MARK.initial}.
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-base leading-4 font-extrabold tracking-[-0.4px] text-white">
          {BRAND_MARK.wordmark}
          {BRAND_MARK.wordmarkAccent}
        </span>
        <span className="text-[9px] leading-[13.5px] font-semibold tracking-[0.9px] text-teal-100 uppercase">
          {APP_TAGLINE}
        </span>
      </span>
    </Link>
  );
}

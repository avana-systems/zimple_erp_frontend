import Link from "next/link";
import { APP_TAGLINE, BRAND_MARK, ROUTES } from "@/lib/constants";

/** "L." badge with the LokaERP wordmark and tagline. */
export function BrandLogo() {
  return (
    <Link href={ROUTES.createAccount} className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-white text-xl font-extrabold tracking-[-1px] shadow-md">
        <span className="text-teal-600">{BRAND_MARK.initial}</span>
        <span className="text-cyan-500">.</span>
      </span>
      <span className="flex flex-col">
        <span className="text-xl leading-5 font-bold tracking-[-0.5px] text-white">
          {BRAND_MARK.wordmark}
          <span className="text-emerald-200">{BRAND_MARK.wordmarkAccent}</span>
        </span>
        <span className="text-[10px] leading-[15px] font-semibold tracking-[0.5px] text-cyan-100 uppercase">
          {APP_TAGLINE}
        </span>
      </span>
    </Link>
  );
}

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Full-width cyan-teal call-to-action button. */
export function GradientButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "w-full rounded-lg bg-linear-to-r from-teal-400 via-cyan-500 to-teal-500 px-6 py-3.5 text-sm leading-5 font-bold tracking-[0.7px] text-white uppercase shadow-md transition hover:brightness-105 disabled:opacity-70",
        className,
      )}
      {...props}
    />
  );
}

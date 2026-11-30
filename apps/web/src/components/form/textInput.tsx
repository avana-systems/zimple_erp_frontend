import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Underlined text input from the Figma design. */
export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "w-full border-b border-gray-500 bg-white px-3 pt-[9px] pb-[11px] text-base text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 aria-invalid:border-red-600",
        className,
      )}
      {...props}
    />
  );
}

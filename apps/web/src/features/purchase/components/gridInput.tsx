import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Small borderless-until-focus input inside a grid cell. */
export function GridInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-7 w-full rounded border border-transparent bg-secondary px-1.5 text-2xs text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

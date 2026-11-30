import { cn } from "@/lib/utils/cn";

type FieldErrorProps = { id: string; message: string; className?: string };

/** Red validation message, linked to its input through `aria-describedby`. */
export function FieldError({ id, message, className }: FieldErrorProps) {
  return (
    <p id={id} className={cn("text-xs text-red-600", className)}>
      {message}
    </p>
  );
}

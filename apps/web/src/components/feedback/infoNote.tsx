import { Info } from "lucide-react";

type InfoNoteProps = { label: string; text: string };

/** Light teal box with an info icon, a bold label and a short explanation. */
export function InfoNote({ label, text }: InfoNoteProps) {
  return (
    <div role="note" className="flex gap-2 rounded-xl border border-teal-100 bg-teal-50 p-3.5 text-xs leading-[18px] text-teal-800">
      <Info aria-hidden className="mt-px size-4 shrink-0 text-teal-600" />
      <p>
        <strong className="font-semibold text-teal-900">{label}</strong> {text}
      </p>
    </div>
  );
}

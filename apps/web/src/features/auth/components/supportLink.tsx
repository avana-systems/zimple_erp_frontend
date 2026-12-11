import { CircleHelp } from "lucide-react";
import { SIGNUP_TEXT } from "@/lib/constants";

/** "Need Assistance?" glass pill in the header. The label is hidden on small screens. */
export function SupportLink() {
  return (
    <a
      href="#"
      className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-[15px] py-[7px] text-xs leading-4 font-medium text-white shadow-sm backdrop-blur-md hover:bg-white/25"
    >
      <CircleHelp className="size-3.5" aria-hidden />
      <span className="hidden sm:inline">{SIGNUP_TEXT.needAssistance}</span>
    </a>
  );
}

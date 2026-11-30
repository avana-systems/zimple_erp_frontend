import { Headset } from "lucide-react";
import { SIGNUP_TEXT } from "@/lib/constants";

/** "Need Assistance?" pill in the header. The label is hidden on small screens. */
export function SupportLink() {
  return (
    <a
      href="#"
      className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-cyan-50 backdrop-blur-md hover:bg-white/20"
    >
      <Headset className="size-4" aria-hidden />
      <span className="hidden sm:inline">{SIGNUP_TEXT.needAssistance}</span>
    </a>
  );
}

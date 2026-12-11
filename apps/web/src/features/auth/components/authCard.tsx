import type { ReactNode } from "react";
import { X } from "lucide-react";
import { SIGNUP_TEXT } from "@/lib/constants";

type AuthCardProps = { title: string; subtitle: string; children: ReactNode };

/** White card with the dotted title, subtitle and close button. */
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="relative mx-4 rounded-3xl bg-white p-6 shadow-2xl sm:p-9">
      <button
        type="button"
        aria-label={SIGNUP_TEXT.dismiss}
        className="absolute top-6 right-6 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
      >
        <X className="size-5" />
      </button>
      <div className="flex flex-col items-center gap-1 pb-7 text-center">
        <h1 className="flex items-center gap-2 text-2xl leading-8 font-bold tracking-[-0.6px] text-teal-700">
          <span className="font-extrabold text-teal-600" aria-hidden>
            •
          </span>
          {title}
          <span className="font-extrabold text-teal-600" aria-hidden>
            •
          </span>
        </h1>
        <p className="text-xs leading-4 font-medium text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

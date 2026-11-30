import type { ReactNode } from "react";
import { X } from "lucide-react";
import { SIGNUP_TEXT } from "@/lib/constants";

type AuthCardProps = { title: string; subtitle: string; children: ReactNode };

/** White card with the dotted title, subtitle and close button. */
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="relative rounded-2xl bg-white p-6 shadow-2xl sm:p-9">
      <button
        type="button"
        aria-label={SIGNUP_TEXT.dismiss}
        className="absolute top-5 right-5 rounded-full p-1.5 text-teal-500 hover:bg-teal-50"
      >
        <X className="size-5" />
      </button>
      <div className="flex flex-col items-center gap-1 pt-1 pb-6 text-center">
        <h1 className="flex items-center gap-2 text-2xl leading-8 font-bold tracking-[-0.6px] text-teal-600">
          <span className="size-1.5 rounded-full bg-teal-500" aria-hidden />
          {title}
          <span className="size-1.5 rounded-full bg-teal-500" aria-hidden />
        </h1>
        <p className="text-xs leading-4 text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

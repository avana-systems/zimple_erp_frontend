import { ArrowLeft } from "lucide-react";
import { SETUP_BUSINESS_TEXT } from "@/lib/constants";

type SetupBusinessActionsProps = { onBack: () => void; onSaveDraft: () => void; draftSaved: boolean };

/** "Back to Owner Registration | Save as Draft" links under the submit button. */
export function SetupBusinessActions({ onBack, onSaveDraft, draftSaved }: SetupBusinessActionsProps) {
  return (
    <div className="flex items-center justify-center gap-4 pt-2 text-xs leading-4">
      <button type="button" onClick={onBack} className="flex items-center gap-1 font-semibold text-slate-600 hover:text-teal-700">
        <ArrowLeft aria-hidden className="size-3.5" />
        {SETUP_BUSINESS_TEXT.backToOwnerRegistration}
      </button>
      <span aria-hidden className="text-slate-300">
        |
      </span>
      <button type="button" onClick={onSaveDraft} className="font-medium text-slate-500 hover:text-teal-700">
        {draftSaved ? SETUP_BUSINESS_TEXT.draftSaved : SETUP_BUSINESS_TEXT.saveDraft}
      </button>
    </div>
  );
}

import { PASSWORD_STRENGTH_COLORS } from "@/lib/constants";

/** Thin bar under the password field; `score` is 0–4. */
export function PasswordStrengthBar({ score }: { score: number }) {
  return (
    <div className="h-1 overflow-hidden rounded-full bg-slate-100" aria-hidden>
      <div
        className="h-full transition-all"
        style={{ width: `${Math.max(score, 1) * 25}%`, backgroundColor: PASSWORD_STRENGTH_COLORS[score] }}
      />
    </div>
  );
}

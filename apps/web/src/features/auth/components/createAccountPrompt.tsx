import Link from "next/link";
import { ROUTES, SIGN_IN_TEXT } from "@/lib/constants";

/** "Don't have an account? Create one" under Sign In. */
export function CreateAccountPrompt() {
  return (
    <p className="pt-2 text-center text-xs leading-4 text-slate-500">
      {SIGN_IN_TEXT.noAccount}{" "}
      <Link href={ROUTES.createAccount} className="font-semibold text-blue-600 hover:underline">
        {SIGN_IN_TEXT.createAccount}
      </Link>
    </p>
  );
}

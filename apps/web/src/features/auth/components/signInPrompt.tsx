import Link from "next/link";
import { ROUTES, SIGNUP_TEXT } from "@/lib/constants";

/** "Already have an account? Sign in" under Owner Registration. */
export function SignInPrompt() {
  return (
    <p className="pt-2 text-center text-xs leading-4 text-slate-500">
      {SIGNUP_TEXT.haveAccount}{" "}
      <Link href={ROUTES.signIn} className="font-semibold text-blue-600 hover:underline">
        {SIGNUP_TEXT.signIn}
      </Link>
    </p>
  );
}

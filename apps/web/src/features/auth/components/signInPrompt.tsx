import { SIGNUP_TEXT } from "@/lib/constants";

export function SignInPrompt() {
  return (
    <p className="pt-2 text-center text-xs leading-4 text-slate-500">
      {SIGNUP_TEXT.haveAccount}{" "}
      <a href="#" className="font-semibold text-blue-600 hover:underline">
        {SIGNUP_TEXT.signIn}
      </a>
    </p>
  );
}

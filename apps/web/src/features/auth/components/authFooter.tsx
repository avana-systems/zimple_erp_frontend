import { COPYRIGHT_NOTICE } from "@/lib/constants";

export function AuthFooter() {
  return (
    <footer className="pt-3 text-center text-3xs text-white/70">
      {COPYRIGHT_NOTICE}
    </footer>
  );
}

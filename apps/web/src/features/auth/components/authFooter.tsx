import { COPYRIGHT_NOTICE } from "@/lib/constants";

export function AuthFooter() {
  return (
    <footer className="py-4 text-center text-xs leading-4 text-cyan-100/70">
      {COPYRIGHT_NOTICE}
    </footer>
  );
}

import type { ReactNode } from "react";
import { AppFooter } from "./appFooter";
import { AppHeader } from "./appHeader";

/** Header, scrolling content area and footer shared by every module page. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <AppHeader />
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-4 px-6 py-6">{children}</main>
      <AppFooter />
    </div>
  );
}

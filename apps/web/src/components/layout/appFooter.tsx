import { FileText, Headset, Monitor } from "lucide-react";
import { FOOTER_STATUS } from "@/features/dashboard/data/dashboardMock";
import { FooterGroup } from "./footerGroup";
import { GstinText } from "./gstinText";

/** Thin status bar at the bottom of the signed-in app. */
export function AppFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-muted bg-secondary px-6 py-2.5 text-label font-semibold text-muted-foreground shadow-[0_-4px_6px_-1px_rgba(15,23,42,0.04)]">
      <FooterGroup
        items={[
          <>
            <span aria-hidden className="size-2 rounded-full bg-success" />
            {FOOTER_STATUS.sync}
          </>,
          <>
            <Monitor aria-hidden className="size-3" />
            {FOOTER_STATUS.terminal}
          </>,
          <>
            <FileText aria-hidden className="size-3" />
            <GstinText />
          </>,
        ]}
      />
      <FooterGroup
        items={[
          <>
            <Headset aria-hidden className="size-3" />
            {FOOTER_STATUS.support}
          </>,
          FOOTER_STATUS.server,
        ]}
      />
    </footer>
  );
}

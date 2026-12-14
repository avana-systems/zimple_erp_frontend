import { FileText } from "lucide-react";
import { FooterGroup } from "./footerGroup";
import { FooterSyncStatus } from "./footerSyncStatus";
import { GstinText } from "./gstinText";

/** Thin status bar at the bottom of the signed-in app: GST portal sync and the business GSTIN. */
export function AppFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-muted bg-secondary px-6 py-2.5 text-label font-semibold text-muted-foreground shadow-[0_-4px_6px_-1px_rgba(15,23,42,0.04)]">
      <FooterGroup
        items={[
          <FooterSyncStatus key="sync" />,
          <>
            <FileText aria-hidden className="size-3" />
            <GstinText />
          </>,
        ]}
      />
    </footer>
  );
}

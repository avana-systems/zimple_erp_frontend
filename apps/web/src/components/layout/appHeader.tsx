import Link from "next/link";
import { Bell, Plus, Search } from "lucide-react";
import { APP_EDITION, HEADER_TEXT, NAV_ITEMS, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { HeaderBusinessSwitcher } from "./headerBusinessSwitcher";
import { HeaderFinancialYear } from "./headerFinancialYear";
import { HeaderGstin } from "./headerGstin";
import { HeaderGstnStatus } from "./headerGstnStatus";
import { HeaderUser } from "./headerUser";

/**
 * Top bar of the signed-in app: brand, business switcher, search, status chips, user, and module tabs.
 * GSTIN, business and user come from GET /me and GET /business-masters/current; financial year and
 * GSTN status from GET /dashboard/overview. Notifications have no API yet, so the bell shows no count.
 */
/** Modules that have a page so far. */
const NAV_ROUTES: Partial<Record<(typeof NAV_ITEMS)[number], string>> = { Dashboard: ROUTES.dashboard, Sales: ROUTES.pos, "Purchase Management": ROUTES.purchaseInvoice, "Inventory Management": ROUTES.itemMaster, "Customer Management": ROUTES.customerMaster };

export function AppHeader({ active = "Dashboard" }: { active?: (typeof NAV_ITEMS)[number] }) {
  return (
    <header className="sticky top-0 z-20 border-b border-muted bg-background/90 px-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="flex min-h-16 flex-wrap items-center gap-4 py-2">
        <div className="flex items-center gap-3">
          <Link href={ROUTES.dashboard} className="flex flex-col">
            <span className="flex items-center gap-1">
              <span className="font-heading text-heading-sm font-semibold text-foreground">LokaERP</span>
              <span className="rounded bg-muted px-1 py-0.5 text-label font-semibold text-primary-strong">
                {APP_EDITION}
              </span>
            </span>
            <HeaderGstin />
          </Link>
          <span aria-hidden className="mx-1 h-6 w-px bg-border" />
          <HeaderBusinessSwitcher />
        </div>

        <label className="relative max-w-[576px] min-w-40 flex-1 px-4">
          <span className="sr-only">Search</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-7 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input type="search" className="h-9 w-full rounded-lg bg-secondary pr-12 pl-9 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40" />
          <kbd className="absolute top-1/2 right-6 -translate-y-1/2 rounded bg-border px-1.5 py-0.5 font-sans text-3xs font-semibold text-muted-foreground">
            ⌘K
          </kbd>
        </label>

        <div className="ml-auto flex items-center gap-3">
          <button type="button" className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs leading-4 font-medium text-white hover:bg-primary-strong">
            <Plus aria-hidden className="size-3" strokeWidth={3} />
            New
          </button>
          <HeaderFinancialYear />
          <HeaderGstnStatus />
          <button type="button" aria-label={HEADER_TEXT.notifications} className="relative flex size-8 items-center justify-center rounded-lg hover:bg-secondary">
            <Bell aria-hidden className="size-4 text-muted-foreground" />
          </button>
          <span aria-hidden className="h-6 w-px bg-border" />
          <HeaderUser />
        </div>
      </div>

      <nav aria-label="Modules" className="-mx-1 flex items-center gap-1 overflow-x-auto py-1.5">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item}
            href={NAV_ROUTES[item] ?? "#"}
            aria-current={item === active ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-lg px-3 py-1.5 whitespace-nowrap",
              item === active
                ? "bg-primary text-base leading-6 font-semibold text-white"
                : "text-xs leading-4 font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {item}
          </Link>
        ))}
      </nav>
    </header>
  );
}

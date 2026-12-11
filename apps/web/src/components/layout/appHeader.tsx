import Link from "next/link";
import { Bell, CalendarDays, Plus, Search } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { COMPANY, CURRENT_USER, NAV_ITEMS } from "@/features/dashboard/data/dashboardMock";
import { HeaderBusinessSwitcher } from "./headerBusinessSwitcher";
import { HeaderGstin } from "./headerGstin";
import { HeaderUser } from "./headerUser";

/**
 * Top bar of the signed-in app: brand, business switcher, search, status chips, user, and module tabs.
 * GSTIN, business and user are live (GET /me, GET /business-masters/current); edition, financial year,
 * GSTN status and notifications are still mock data until the backend has them.
 */
export function AppHeader({ active = "Dashboard" }: { active?: (typeof NAV_ITEMS)[number] }) {
  return (
    <header className="sticky top-0 z-20 border-b border-muted bg-background/90 px-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="flex min-h-16 flex-wrap items-center gap-4 py-2">
        <div className="flex items-center gap-3">
          <Link href={ROUTES.dashboard} className="flex flex-col">
            <span className="flex items-center gap-1">
              <span className="font-heading text-heading-sm font-semibold text-foreground">LokaERP</span>
              <span className="rounded bg-muted px-1 py-0.5 text-label font-semibold text-primary-strong">
                {COMPANY.edition}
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
          <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-label font-semibold text-foreground">
            <CalendarDays aria-hidden className="size-3" />
            {COMPANY.financialYear}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-success-soft px-2 py-1 text-label font-semibold text-mint-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-success" />
            {COMPANY.gstnStatus}
          </span>
          <button type="button" aria-label={`${CURRENT_USER.notifications} notifications`} className="relative flex size-8 items-center justify-center rounded-lg hover:bg-secondary">
            <Bell aria-hidden className="size-4 text-muted-foreground" />
            <span className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] leading-none font-bold text-white">
              {CURRENT_USER.notifications}
            </span>
          </button>
          <span aria-hidden className="h-6 w-px bg-border" />
          <HeaderUser />
        </div>
      </div>

      <nav aria-label="Modules" className="-mx-1 flex items-center gap-1 overflow-x-auto py-1.5">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item}
            href={item === "Dashboard" ? ROUTES.dashboard : "#"}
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

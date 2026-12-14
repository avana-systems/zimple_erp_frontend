const MONTH = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });

/** "2026-12-11" → "DEC" (the GSTR-1 return period chip). */
export function formatMonthTag(isoDate: string): string {
  return MONTH.format(new Date(`${isoDate}T00:00:00Z`)).toUpperCase();
}

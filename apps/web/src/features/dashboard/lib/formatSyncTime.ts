const TIME = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });

/** ISO timestamp → "14:02:18 IST". */
export function formatSyncTime(iso: string): string {
  return `${TIME.format(new Date(iso))} IST`;
}

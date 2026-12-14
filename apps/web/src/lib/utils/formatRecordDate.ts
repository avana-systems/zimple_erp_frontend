/** "Today, 11:42 AM" for today, otherwise "14 Jan 2024". */
export function formatRecordDate(iso: string): string {
  const date = new Date(iso);
  const sameDay = date.toDateString() === new Date().toDateString();
  return sameDay
    ? `Today, ${date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

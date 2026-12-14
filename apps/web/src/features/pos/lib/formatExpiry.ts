/** "2027-10-31" → "10/27", the short expiry printed on packs. */
export function formatExpiry(date: string): string {
  const [year, month] = date.split("-");
  return `${month}/${year.slice(2)}`;
}

/** 1 → "LOC-01". */
export function formatLocationCode(code: number): string {
  return `LOC-${String(code).padStart(2, "0")}`;
}

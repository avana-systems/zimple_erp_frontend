/** Whole paise → the backend's decimal string: 14095 → "140.95". */
export function toRupeeString(paise: number): string {
  return (paise / 100).toFixed(2);
}

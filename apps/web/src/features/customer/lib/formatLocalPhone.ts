/** "9810123456" → "98101 23456"; shorter input is grouped as typed ("98101 2"). */
export function formatLocalPhone(digits: string): string {
  return digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;
}

/** "+91" + "98765 43210" → "+919876543210", the format the backend stores. */
export function toE164(callingCode: string, number: string): string {
  return `${callingCode}${number.replace(/\s+/g, "")}`;
}

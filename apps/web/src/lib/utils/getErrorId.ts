/** Returns "<field>-error" when the field has an error, for `aria-describedby`. */
export function getErrorId(field: string, hasError: boolean): string | undefined {
  return hasError ? `${field}-error` : undefined;
}

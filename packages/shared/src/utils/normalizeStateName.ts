/** Lower-case, "&" → "and", letters only: "Andaman & Nicobar Islands" → "andamanandnicobarislands". */
export function normalizeStateName(name: string): string {
  return name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
}

/** Rounds to the nearest whole number, halves away from zero, ignoring float noise (2.4999999999 → 2, 2.5 → 3). */
export function roundHalfUp(value: number): number {
  return Math.sign(value) * Math.round(Math.abs(value) + 1e-9);
}

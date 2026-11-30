/** Width (0–100) of the stepper's progress line when `current` (0-based) of `total` steps is active. */
export function getStepProgress(current: number, total: number): number {
  return ((current + 1) / (total + 1)) * 100;
}

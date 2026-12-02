export type StepStatus = 'done' | 'active' | 'upcoming';

/** Whether step `index` is finished, the current one, or still ahead (both 0-based). */
export function getStepStatus(index: number, current: number): StepStatus {
  if (index < current) return 'done';
  return index === current ? 'active' : 'upcoming';
}

import { roundHalfUp } from './roundHalfUp';

/** Rupees (a number or the backend's decimal string, e.g. "140.95") → whole paise (14095). Empty or invalid → 0. */
export function toPaise(rupees: string | number | null | undefined): number {
  const value = typeof rupees === 'number' ? rupees : Number.parseFloat(rupees ?? '');
  return Number.isFinite(value) ? roundHalfUp(value * 100) : 0;
}

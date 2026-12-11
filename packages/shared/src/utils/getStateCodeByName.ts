import { INDIAN_STATES } from '../constants/setupBusiness';
import { normalizeStateName } from './normalizeStateName';

/** Old or alternative names some sources (e.g. India Post) still use. */
const ALIASES: Record<string, string> = {
  orissa: '21',
  pondicherry: '34',
  uttaranchal: '05',
  chattisgarh: '22',
  newdelhi: '07',
  nctofdelhi: '07',
  damananddiu: '26',
  dadraandnagarhaveli: '26',
};

const CODES_BY_NAME: Record<string, string> = {
  ...ALIASES,
  ...Object.fromEntries(
    INDIAN_STATES.filter((state) => state.value).map((state) => [normalizeStateName(state.label.replace(/\s*\(\d+\)$/, '')), state.value]),
  ),
};

/** GST state code for a state or union territory name, e.g. "Maharashtra" → "27", or null if unknown. */
export function getStateCodeByName(name: string): string | null {
  return CODES_BY_NAME[normalizeStateName(name)] ?? null;
}

import { z } from 'zod';
import { INDIAN_MOBILE_REGEX } from '../constants/validation';

/** Indian mobile number: 10 digits starting 6–9. Spaces are allowed while typing. */
export const mobileSchema = z
  .string()
  .transform((v) => v.replace(/\s+/g, ''))
  .pipe(z.string().regex(INDIAN_MOBILE_REGEX, 'Enter a valid 10-digit mobile number'));

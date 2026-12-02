import { z } from 'zod';
import {
  ADDRESS_MIN_LENGTH,
  BUSINESS_NAME_MIN_LENGTH,
  CITY_MIN_LENGTH,
  GSTIN_REGEX,
  PAN_REGEX,
  PINCODE_REGEX,
} from '../constants/validation';
import { getGstinAutofill } from '../utils/getGstinAutofill';

/** Step 2 of sign-up: the business's legal, tax and address details. */
export const setupBusinessSchema = z
  .object({
    legalName: z.string().trim().min(BUSINESS_NAME_MIN_LENGTH, 'Enter the legal or trade name'),
    constitution: z.string().min(1, 'Select the constitution of business'),
    industry: z.string().min(1, 'Select the business industry'),
    noGstin: z.boolean(),
    gstin: z.string().trim().toUpperCase(),
    pan: z.string().trim().toUpperCase().regex(PAN_REGEX, 'Enter a valid 10-character PAN'),
    posCounters: z.string().min(1, 'Select the number of counters'),
    address: z.string().trim().min(ADDRESS_MIN_LENGTH, 'Enter the registered address'),
    locality: z.string().trim(),
    pincode: z.string().trim().regex(PINCODE_REGEX, 'Enter a valid 6-digit pincode'),
    city: z.string().trim().min(CITY_MIN_LENGTH, 'Enter the city or district'),
    state: z.string().min(1, 'Select the state'),
    eInvoicing: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.noGstin) return;
    if (!GSTIN_REGEX.test(data.gstin)) {
      ctx.addIssue({ code: 'custom', path: ['gstin'], message: 'Enter a valid 15-character GSTIN' });
      return;
    }
    const autofill = getGstinAutofill(data.gstin);
    if (autofill && autofill.pan !== data.pan) {
      ctx.addIssue({ code: 'custom', path: ['pan'], message: 'PAN must match GSTIN digits 3 to 12' });
    }
    if (autofill && autofill.stateCode !== data.state) {
      ctx.addIssue({ code: 'custom', path: ['state'], message: 'State must match the GSTIN state code' });
    }
  });

export type SetupBusinessInput = z.input<typeof setupBusinessSchema>;
export type SetupBusinessValues = z.output<typeof setupBusinessSchema>;

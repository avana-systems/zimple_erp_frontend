import type { SetupBusinessInput } from '../schemas/setupBusinessSchema';

export const SETUP_BUSINESS_TITLE = 'Business Registration';
export const SETUP_BUSINESS_SUBTITLE = 'Set up legal entity, GSTIN, and primary registered address';

/** Dropdown values match the backend's (GET /business-masters/registration-options): value is sent, label is shown. */
export const BUSINESS_CONSTITUTIONS = [
  { value: '', label: 'Select constitution' },
  { value: 'sole_proprietorship', label: 'Sole Proprietorship' },
  { value: 'partnership', label: 'Partnership Firm' },
  { value: 'llp', label: 'Limited Liability Partnership (LLP)' },
  { value: 'private_limited', label: 'Private Limited Company' },
  { value: 'public_limited', label: 'Public Limited Company' },
  { value: 'opc', label: 'One Person Company (OPC)' },
  { value: 'huf', label: 'Hindu Undivided Family (HUF)' },
  { value: 'trust_society', label: 'Trust / Society' },
  { value: 'other', label: 'Other' },
] as const;

export const BUSINESS_INDUSTRIES = [
  { value: '', label: 'Select industry' },
  { value: 'fmcg_wholesale_grocery', label: 'FMCG & Wholesale Grocery' },
  { value: 'supermarket_retail', label: 'Supermarket / Retail Store' },
  { value: 'pharmacy', label: 'Pharmacy & Medical Store' },
  { value: 'apparel_footwear', label: 'Apparel & Footwear' },
  { value: 'electronics_appliances', label: 'Electronics & Appliances' },
  { value: 'hardware_building', label: 'Hardware & Building Materials' },
  { value: 'restaurant_food', label: 'Restaurant & Food Service' },
  { value: 'bakery_sweets', label: 'Bakery & Sweets' },
  { value: 'stationery_books', label: 'Stationery & Books' },
  { value: 'jewellery', label: 'Jewellery' },
  { value: 'auto_parts', label: 'Automobile Parts' },
  { value: 'distribution', label: 'Distribution / Stockist' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'other', label: 'Other' },
] as const;

export const POS_COUNTER_OPTIONS = [
  { value: '', label: 'Select counters' },
  { value: '1', label: 'Single Counter' },
  { value: '2_5', label: '2 to 5 Counters (Multi-till POS)' },
  { value: '6_10', label: '6 to 10 Counters' },
  { value: '11_plus', label: 'More than 10 Counters / Multi-outlet' },
] as const;

/** The values the backend accepts (the options above minus the empty placeholder). */
type OptionValue<T extends readonly { value: string }[]> = Exclude<T[number]['value'], ''>;
export type ConstitutionOfBusiness = OptionValue<typeof BUSINESS_CONSTITUTIONS>;
export type IndustryCategory = OptionValue<typeof BUSINESS_INDUSTRIES>;
export type PosCounterRange = OptionValue<typeof POS_COUNTER_OPTIONS>;

/** States and union territories with their GST state codes (the first 2 digits of a GSTIN). */
export const INDIAN_STATES = [
  { value: '', label: 'Select state' },
  { value: '37', label: 'Andhra Pradesh (37)' },
  { value: '12', label: 'Arunachal Pradesh (12)' },
  { value: '18', label: 'Assam (18)' },
  { value: '10', label: 'Bihar (10)' },
  { value: '22', label: 'Chhattisgarh (22)' },
  { value: '30', label: 'Goa (30)' },
  { value: '24', label: 'Gujarat (24)' },
  { value: '06', label: 'Haryana (06)' },
  { value: '02', label: 'Himachal Pradesh (02)' },
  { value: '20', label: 'Jharkhand (20)' },
  { value: '29', label: 'Karnataka (29)' },
  { value: '32', label: 'Kerala (32)' },
  { value: '23', label: 'Madhya Pradesh (23)' },
  { value: '27', label: 'Maharashtra (27)' },
  { value: '14', label: 'Manipur (14)' },
  { value: '17', label: 'Meghalaya (17)' },
  { value: '15', label: 'Mizoram (15)' },
  { value: '13', label: 'Nagaland (13)' },
  { value: '21', label: 'Odisha (21)' },
  { value: '03', label: 'Punjab (03)' },
  { value: '08', label: 'Rajasthan (08)' },
  { value: '11', label: 'Sikkim (11)' },
  { value: '33', label: 'Tamil Nadu (33)' },
  { value: '36', label: 'Telangana (36)' },
  { value: '16', label: 'Tripura (16)' },
  { value: '09', label: 'Uttar Pradesh (09)' },
  { value: '05', label: 'Uttarakhand (05)' },
  { value: '19', label: 'West Bengal (19)' },
  { value: '35', label: 'Andaman and Nicobar Islands (35)' },
  { value: '04', label: 'Chandigarh (04)' },
  { value: '26', label: 'Dadra and Nagar Haveli and Daman and Diu (26)' },
  { value: '07', label: 'Delhi (07)' },
  { value: '01', label: 'Jammu and Kashmir (01)' },
  { value: '38', label: 'Ladakh (38)' },
  { value: '31', label: 'Lakshadweep (31)' },
  { value: '34', label: 'Puducherry (34)' },
] as const;

/** Label, placeholder and hint for each Business Setup field. */
export const SETUP_BUSINESS_FIELDS = {
  legalName: { label: 'Legal / Trade Name', placeholder: 'e.g. Agarwal Wholesale & Retail Traders' },
  constitution: { label: 'Constitution of Business' },
  industry: { label: 'Business Industry / Category' },
  gstin: { label: 'GSTIN (Goods & Services Tax ID)', placeholder: 'e.g. 27AABCA9821F1ZX' },
  noGstin: { label: "I don't have GSTIN / Composition Scheme (Turnover < ₹40 Lakhs)" },
  pan: {
    label: 'Business PAN',
    placeholder: 'e.g. AABCA9821F',
    autoDescription: 'Auto-extracted from GSTIN digits 3 to 12',
  },
  posCounters: { label: 'POS Billing Counters / Outlets' },
  address: { label: 'Registered Street Address / Shop No.', placeholder: 'e.g. Shop No. 12, APMC Market Yard' },
  locality: { label: 'Locality / Landmark', placeholder: 'e.g. Near Vashi Fruit Market', hint: 'optional' },
  pincode: { label: 'Pincode', placeholder: 'e.g. 400705' },
  city: { label: 'City / District', placeholder: 'e.g. Navi Mumbai' },
  state: { label: 'State (Code)' },
} as const;

export const SETUP_BUSINESS_SUBMIT_LABEL = 'Save & Go to Dashboard';

/** Starting values for the Business Setup form. */
export const SETUP_BUSINESS_DEFAULTS = {
  legalName: '',
  constitution: '',
  industry: '',
  noGstin: false,
  gstin: '',
  pan: '',
  posCounters: '',
  address: '',
  locality: '',
  pincode: '',
  city: '',
  state: '',
  eInvoicing: true,
} satisfies SetupBusinessInput;

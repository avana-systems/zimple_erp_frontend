const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Whole paise → Indian rupees with paise, e.g. 169300 → '₹1,693.00'. */
export function formatRupees(paise: number): string {
  return rupeeFormatter.format(paise / 100);
}

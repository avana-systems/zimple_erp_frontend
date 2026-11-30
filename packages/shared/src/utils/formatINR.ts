const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** Formats a number as Indian rupees, e.g. 15999 → '₹15,999'. */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

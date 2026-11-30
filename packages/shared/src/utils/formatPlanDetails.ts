import { formatINR } from './formatINR';

type PlanDetails = { pricePerYear: number; users: number; highlight: string };

/** The plan line after its name, e.g. '₹15,999/yr · 5 Users · GST Auto-Sync'. */
export function formatPlanDetails({ pricePerYear, users, highlight }: PlanDetails): string {
  return `${formatINR(pricePerYear)}/yr · ${users} Users · ${highlight}`;
}

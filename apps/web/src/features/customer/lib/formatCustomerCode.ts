/** 421 → "CUST-00421". */
export function formatCustomerCode(code: number): string {
  return `CUST-${String(code).padStart(5, "0")}`;
}

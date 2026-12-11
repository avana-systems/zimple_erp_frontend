import { GstinText } from "./gstinText";

/** The GSTIN line under the brand. */
export function HeaderGstin() {
  return (
    <span className="text-label font-semibold text-muted-foreground">
      <GstinText />
    </span>
  );
}

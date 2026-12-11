import { Fragment, type ReactNode } from "react";
import { FooterDivider } from "./footerDivider";

/** A row of footer items with a divider between each. */
export function FooterGroup({ items }: { items: ReactNode[] }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && <FooterDivider />}
          <span className="flex items-center gap-1.5">{item}</span>
        </Fragment>
      ))}
    </div>
  );
}

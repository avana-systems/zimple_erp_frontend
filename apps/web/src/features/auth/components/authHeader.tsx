import { BrandLogo } from "./brandLogo";
import { SupportLink } from "./supportLink";

export function AuthHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[1024px] items-center justify-between py-2">
      <BrandLogo />
      <SupportLink />
    </header>
  );
}

import { BrandLogo } from "./brandLogo";
import { SupportLink } from "./supportLink";

export function AuthHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[1152px] items-center justify-between sm:px-6">
      <BrandLogo />
      <SupportLink />
    </header>
  );
}

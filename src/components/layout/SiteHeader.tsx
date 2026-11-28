import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CartLink } from "./CartLink";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";

/**
 * Logo left, links centred, the cart right. On phones the links
 * move into MobileMenu beside the cart.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="relative mx-auto grid max-w-page grid-cols-[1fr_auto] items-center gap-4 px-5 py-3 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="riso justify-self-start whitespace-nowrap font-display text-2xl font-semibold italic text-berry sm:text-[1.75rem]"
        >
          {siteConfig.name}
        </Link>
        <MainNav />
        <div className="flex items-center justify-end gap-2 sm:gap-5">
          <CartLink />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

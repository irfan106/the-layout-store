"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { helpNav, isCurrent, shopNav } from "./nav-items";

/** Desktop links, text only. A pink rule grows under a link on hover and stays under the current page. */
export function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-6 text-sm lg:gap-8">
        {[...shopNav, helpNav].map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={isCurrent(pathname, n.href) ? "page" : undefined}
              className="relative block py-2 text-ink/75 transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-control after:bg-pink after:transition-transform after:duration-300 after:ease-paper hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-berry aria-[current=page]:after:scale-x-100"
            >
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { siteConfig } from "@/config/site";
import { ArrowRightIcon, ChatIcon } from "@/components/ds/icons";
import { helpNav, isCurrent, shopNav } from "./nav-items";

const links = [...shopNav, helpNav];

const bar = "absolute inset-x-0 h-0.5 rounded-control bg-current transition duration-300 ease-paper";

/**
 * Phone menu: a three-line button that opens a contents panel under the header.
 * The panel is portalled to <body> so no header styling can trap its fixed
 * positioning, and it runs from the header's bottom edge to the bottom of the
 * screen so long lists scroll. Closes on a link, Escape, the
 * backdrop or a route change.
 */
export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedOn, setOpenedOn] = useState(pathname);
  const [top, setTop] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // A route change closes the menu (state adjusted during render, not in an effect).
  if (open && openedOn !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  function toggle() {
    const header = buttonRef.current?.closest("header");
    setTop(header ? header.getBoundingClientRect().bottom : 0);
    setOpenedOn(pathname);
    setOpen((o) => !o);
  }

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="inline-flex h-control min-w-control items-center justify-center gap-2.5 rounded-control border border-ink/20 bg-sheet text-sm transition-colors hover:border-ink sm:px-4"
      >
        <span className="max-sm:sr-only">{open ? "Close" : "Menu"}</span>
        {/* Three lines that fold into a cross when open. */}
        <span aria-hidden className="relative block h-3.5 w-[18px]">
          <span className={`${bar} top-0 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`${bar} top-1/2 -translate-y-1/2 ${open ? "opacity-0" : ""}`} />
          <span className={`${bar} bottom-0 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </span>
      </button>

      {open &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              style={{ top }}
              className="fixed inset-x-0 bottom-0 z-40 bg-ink/25 md:hidden"
            />
            <nav
              id={panelId}
              aria-label="Main"
              style={{ top, maxHeight: `calc(100dvh - ${top}px)` }}
              className="fixed inset-x-0 z-40 animate-menu-in overflow-y-auto overscroll-contain border-b border-line bg-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 shadow-print md:hidden"
            >
              <ul className="divide-y divide-line">
                {links.map((n) => {
                  const current = isCurrent(pathname, n.href);
                  return (
                    <li key={n.href}>
                      <Link
                        href={n.href}
                        aria-current={current ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className="group flex items-center gap-4 py-3"
                      >
                        <span
                          className={`grid size-10 shrink-0 place-items-center rounded-field transition-colors ${current ? "bg-berry text-sheet" : "bg-blush text-berry"}`}
                        >
                          <n.Icon size={20} />
                        </span>
                        <span className={`flex-1 font-display text-xl ${current ? "text-berry" : ""}`}>{n.label}</span>
                        <ArrowRightIcon className="text-ink/30 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                className="mt-4 flex items-center gap-3 rounded-panel bg-blush p-3 text-sm"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-field bg-sheet text-berry">
                  <ChatIcon size={20} />
                </span>
                <span>
                  Questions? Message us on WhatsApp
                  <span className="block font-medium text-berry">{siteConfig.contact.whatsappDisplay}</span>
                </span>
              </a>
            </nav>
          </>,
          document.body,
        )}
    </div>
  );
}

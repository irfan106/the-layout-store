"use client";

import Link from "next/link";
import { cartCount, useCart } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { BagIcon } from "@/components/ds/icons";

export function CartLink() {
  const hydrated = useHydrated();
  const count = useCart((s) => cartCount(s.lines));
  const lastAddedAt = useCart((s) => s.lastAddedAt);
  const shown = hydrated ? count : 0;

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${shown} ${shown === 1 ? "item" : "items"}`}
      className="inline-flex h-control items-center gap-2 rounded-control bg-berry px-3 sm:px-4 text-sm text-sheet transition-colors hover:bg-berry-deep"
    >
      <BagIcon size={18} />
      <span className="hidden sm:inline">Cart</span>
      <span
        key={lastAddedAt}
        aria-hidden
        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-control px-1.5 text-xs font-medium ${
          shown > 0 ? "bg-candy text-berry-deep" : "bg-sheet/15 text-sheet"
        } ${lastAddedAt > 0 ? "animate-bump" : ""}`}
      >
        {shown}
      </span>
    </Link>
  );
}

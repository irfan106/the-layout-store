"use client";

import type { CartLine } from "@/types/order";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";

/** Every Add to cart goes through here: adds (or merges) the line and confirms with a toast. */
export function useAddToCart() {
  const add = useCart((s) => s.add);
  const show = useToast((s) => s.show);

  return (line: Omit<CartLine, "lineId">) => {
    add(line);
    show({ text: `${line.name} added to cart`, href: "/cart", linkLabel: "View cart" });
  };
}

import type { Metadata } from "next";
import { getAddOns, getTemplates } from "@/lib/catalog";
import { CartView } from "@/features/cart/CartView";

export const metadata: Metadata = { title: "Cart" };

export default async function CartPage() {
  const [templates, addOns] = await Promise.all([getTemplates(), getAddOns()]);
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Cart</h1>
      <CartView templates={templates} addOns={addOns} />
    </div>
  );
}

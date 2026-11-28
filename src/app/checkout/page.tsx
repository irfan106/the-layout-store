import type { Metadata } from "next";
import { getAddOns, getShippingRates, getTemplates } from "@/lib/catalog";
import { CheckoutForm } from "@/features/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const [templates, addOns, rates] = await Promise.all([getTemplates(), getAddOns(), getShippingRates()]);
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Checkout</h1>
      <CheckoutForm templates={templates} addOns={addOns} rates={rates} />
    </div>
  );
}

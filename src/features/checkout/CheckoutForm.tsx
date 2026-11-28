"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { AddOn, MagazineTemplate, ShippingRates } from "@/types/catalog";
import type { Customer, ShippingMethod } from "@/types/order";
import { siteConfig } from "@/config/site";
import { Button, ButtonLink, ChoiceGroup, Field, Notice } from "@/components/ds";
import { cartItemsTotal, useCart } from "@/store/cart";
import { useOrders } from "@/store/orders";
import { useHydrated } from "@/lib/use-hydrated";
import { inr } from "@/lib/format";
import { createOrder } from "@/services/orders";
import { LineArt } from "@/features/cart/LineArt";
import { BookIcon, CheckIcon } from "@/components/ds/icons";

type Errors = Partial<Record<keyof Customer, string>>;

const empty: Customer = { name: "", phone: "", email: "", address: "", city: "", state: "", pincode: "" };

function validate(c: Customer): Errors {
  const e: Errors = {};
  if (!c.name.trim()) e.name = "Enter the name for delivery.";
  if (!/^[6-9]\d{9}$/.test(c.phone.replace(/\D/g, "").slice(-10))) e.phone = "Enter a 10-digit mobile number.";
  if (!/^\S+@\S+\.\S+$/.test(c.email)) e.email = "Enter an email like name@example.com.";
  if (!c.address.trim()) e.address = "Enter the house, street and area.";
  if (!c.city.trim()) e.city = "Enter the city.";
  if (!c.state.trim()) e.state = "Enter the state.";
  if (!/^\d{6}$/.test(c.pincode)) e.pincode = "Enter the 6-digit pincode.";
  return e;
}

export interface CheckoutFormProps {
  templates: MagazineTemplate[];
  addOns: AddOn[];
  rates: ShippingRates;
}

export function CheckoutForm({ templates, addOns, rates }: CheckoutFormProps) {
  const hydrated = useHydrated();
  const router = useRouter();
  const { lines, addOnIds, clear } = useCart();
  const save = useOrders((s) => s.save);
  const [customer, setCustomer] = useState<Customer>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [shipping, setShipping] = useState<ShippingMethod>("standard");
  const [placing, setPlacing] = useState(false);

  if (!hydrated) return <div aria-busy className="mt-10 h-96 animate-pulse rounded-panel bg-line/60" />;

  if (lines.length === 0) {
    return (
      <div className="mt-10 max-w-lg">
        <Notice
          action={
            <ButtonLink href="/products/magazine">
              <BookIcon />
              Make a magazine
            </ButtonLink>
          }
        >
          Your cart is empty, so there is nothing to check out.
        </Notice>
      </div>
    );
  }

  const items = cartItemsTotal(lines);
  const extras = addOns.filter((a) => addOnIds.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const delivery = rates[shipping];
  const total = items + extras + delivery;

  function set<K extends keyof Customer>(key: K, value: string) {
    setCustomer((c) => ({ ...c, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function placeOrder(e: FormEvent) {
    e.preventDefault();
    const found = validate(customer);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setPlacing(true);
    // Real flow: POST /orders, open Razorpay checkout with the returned order id,
    // and only treat the order as paid after the payment webhook confirms it.
    const order = await createOrder({
      customer,
      lines,
      addOnIds,
      shipping,
      totals: { items, addOns: extras, shipping: delivery, total },
    });
    save(order);
    clear();
    router.push("/order");
  }

  const field = (key: keyof Customer) => ({
    name: key,
    value: customer[key],
    error: errors[key],
    onChange: (ev: { target: { value: string } }) => set(key, ev.target.value),
  });

  return (
    <form noValidate onSubmit={placeOrder} className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-10">
        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-5 font-display text-xl">Delivery details</legend>
          <Field label="Full name" autoComplete="name" className="sm:col-span-2" {...field("name")} />
          <Field label="Mobile number" type="tel" inputMode="numeric" autoComplete="tel" hint="We send order updates on WhatsApp." {...field("phone")} />
          <Field label="Email" type="email" autoComplete="email" {...field("email")} />
          <Field label="Address" multiline autoComplete="street-address" className="sm:col-span-2" {...field("address")} />
          <Field label="City" autoComplete="address-level2" {...field("city")} />
          <Field label="State" autoComplete="address-level1" {...field("state")} />
          <Field label="Pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...field("pincode")} />
        </fieldset>

        <ChoiceGroup
          label="Delivery speed"
          name="shipping"
          value={shipping}
          onChange={(v) => setShipping(v as ShippingMethod)}
          options={[
            { value: "standard", label: `Standard, ${rates.standard === 0 ? "free" : inr(rates.standard)}`, detail: siteConfig.shipping.standardDays },
            { value: "express", label: `Express, ${inr(rates.express)}`, detail: siteConfig.shipping.expressDays },
          ]}
        />

        <section aria-labelledby="pay-title">
          <h2 id="pay-title" className="font-display text-xl">Payment</h2>
          <p className="mt-2 max-w-prose text-sm text-ink-soft">
            UPI, cards and netbanking through Razorpay. In this preview no payment is taken and the order goes straight
            to the photo upload step.
          </p>
        </section>
      </div>

      <aside className="h-fit rounded-panel border border-line bg-sheet p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-xl">Your order</h2>
        <ul className="mt-4 space-y-4">
          {lines.map((l) => (
            <li key={l.lineId} className="flex gap-3">
              <LineArt line={l} templates={templates} />
              <div className="text-sm">
                <p className="font-medium">
                  {l.name} {l.qty > 1 && <span className="text-ink-soft">× {l.qty}</span>}
                </p>
                <p className="text-ink-soft">{l.summary}</p>
                <p className="mt-1">{inr(l.unitPrice * l.qty)}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between"><dt>Items</dt><dd>{inr(items)}</dd></div>
          {extras > 0 && <div className="flex justify-between"><dt>Add-ons</dt><dd>{inr(extras)}</dd></div>}
          <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery === 0 ? "Free" : inr(delivery)}</dd></div>
          <div className="flex justify-between border-t border-line pt-3 text-base font-medium"><dt>Total</dt><dd>{inr(total)}</dd></div>
        </dl>
        <Button type="submit" size="lg" busy={placing} disabled={placing} className="mt-6 w-full">
          {!placing && <CheckIcon size={18} />}
          {placing ? "Placing order" : `Place order, ${inr(total)}`}
        </Button>
      </aside>
    </form>
  );
}

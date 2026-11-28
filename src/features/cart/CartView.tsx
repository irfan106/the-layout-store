"use client";

import type { AddOn, MagazineTemplate } from "@/types/catalog";
import { Button, ButtonLink, Price } from "@/components/ds";
import { MAX_QTY, cartItemsTotal, useCart } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { inr } from "@/lib/format";
import { LineArt } from "./LineArt";
import { ArrowRightIcon, BookIcon, CheckIcon, GiftIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/ds/icons";

export interface CartViewProps {
  templates: MagazineTemplate[];
  addOns: AddOn[];
}

export function CartView({ templates, addOns }: CartViewProps) {
  const hydrated = useHydrated();
  const { lines, addOnIds, setQty, remove, toggleAddOn } = useCart();

  if (!hydrated) {
    return (
      <div aria-busy className="mt-10 space-y-4">
        {[1, 2].map((n) => (
          <div key={n} className="h-28 animate-pulse rounded-panel bg-line/60" />
        ))}
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mt-10 rounded-slab bg-blush px-6 py-16 text-center">
        <p className="font-display text-2xl">Your cart is empty</p>
        <p className="mt-2 text-ink-soft">Start with a magazine or pick a ready-made combo.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/products/magazine">
            <BookIcon />
            Make a magazine
          </ButtonLink>
          <ButtonLink href="/combos" tone="secondary">
            <GiftIcon />
            See gift combos
          </ButtonLink>
        </div>
      </div>
    );
  }

  const items = cartItemsTotal(lines);
  const extras = addOns.filter((a) => addOnIds.includes(a.id)).reduce((s, a) => s + a.price, 0);

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map((l) => (
          <li key={l.lineId} className="flex gap-4 py-5 sm:gap-6">
            <LineArt line={l} templates={templates} />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg">{l.name}</h2>
                <Price amount={l.unitPrice * l.qty} />
              </div>
              <p className="text-sm text-ink-soft">{l.summary}</p>
              {l.templateNames && l.templateNames.length > 0 && (
                <p className="text-sm text-ink-soft">Templates: {l.templateNames.join(", ")}</p>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                <div className="inline-flex items-center rounded-control border border-ink/20 bg-sheet">
                  <button
                    type="button"
                    aria-label={`One less ${l.name}`}
                    disabled={l.qty <= 1}
                    onClick={() => setQty(l.lineId, l.qty - 1)}
                    className="grid h-control w-control place-items-center rounded-control disabled:opacity-35"
                  >
                    <MinusIcon />
                  </button>
                  <span aria-live="polite" className="min-w-8 text-center text-sm">
                    <span className="sr-only">Quantity </span>
                    {l.qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`One more ${l.name}`}
                    disabled={l.qty >= MAX_QTY}
                    onClick={() => setQty(l.lineId, l.qty + 1)}
                    className="grid h-control w-control place-items-center rounded-control disabled:opacity-35"
                  >
                    <PlusIcon />
                  </button>
                </div>
                <Button type="button" tone="quiet" onClick={() => remove(l.lineId)}>
                  <TrashIcon />
                  Remove
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-panel border border-line bg-sheet p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-xl">Add a finishing touch</h2>
        <ul className="mt-4 space-y-3">
          {addOns.map((a) => {
            const on = addOnIds.includes(a.id);
            return (
              <li key={a.id} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">
                    {a.name} <span className="font-normal text-ink-soft">{inr(a.price)}</span>
                  </p>
                  <p className="text-xs text-ink-soft">{a.description}</p>
                </div>
                <Button type="button" tone="secondary" aria-pressed={on} onClick={() => toggleAddOn(a.id)}>
                  {on ? <CheckIcon /> : <PlusIcon />}
                  {on ? "Added" : "Add"}
                </Button>
              </li>
            );
          })}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Items</dt>
            <dd>{inr(items)}</dd>
          </div>
          {extras > 0 && (
            <div className="flex justify-between">
              <dt>Add-ons</dt>
              <dd>{inr(extras)}</dd>
            </div>
          )}
          <div className="flex justify-between text-ink-soft">
            <dt>Delivery</dt>
            <dd>Chosen at checkout</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
            <dt>Subtotal</dt>
            <dd>{inr(items + extras)}</dd>
          </div>
        </dl>
        <ButtonLink href="/checkout" size="lg" className="mt-6 w-full">
          Go to checkout
          <ArrowRightIcon size={18} />
        </ButtonLink>
      </aside>
    </div>
  );
}

import type { Metadata } from "next";
import { getAddOns, getCombos, getProducts, getTemplates } from "@/lib/catalog";
import type { ProductKind } from "@/types/catalog";
import { ButtonLink, Reveal, Section } from "@/components/ds";
import { ProductTile, productCell } from "@/features/product/ProductTile";
import { ComboCard, comboTints } from "@/features/combos/ComboCard";
import { AddOnCard } from "@/features/gifts/AddOnCard";
import { ArrowRightIcon, GiftIcon } from "@/components/ds/icons";

export const metadata: Metadata = {
  title: "Gifts",
  description: "Custom mugs, A4 frames, photo cubes and mouse pads made with your photos.",
};

// Personalised gifts: everything except the magazine and polaroids, which have their own pages.
const giftKinds: ProductKind[] = ["mug", "frame", "cube", "mousepad"];

export default async function GiftsPage() {
  const [products, templates, combos, addOns] = await Promise.all([
    getProducts(),
    getTemplates(),
    getCombos(),
    getAddOns(),
  ]);
  const gifts = products.filter((p) => giftKinds.includes(p.kind));

  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h1 className="font-display text-3xl sm:text-4xl">Gifts</h1>
          <p className="mt-4 text-lg text-ink-soft">
            Everyday things with your photos on them. Each one is printed to order and we show you the design before it
            goes to print.
          </p>
        </div>
        <ButtonLink href="/combos" tone="secondary" size="lg">
          <GiftIcon size={18} />
          See gift combos
        </ButtonLink>
      </div>

      <ul className="grain mt-12 grid grid-cols-2 gap-3 rounded-slab bg-blush p-4 sm:gap-5 sm:p-8 lg:grid-cols-4">
        {gifts.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 70} className={productCell}>
            <ProductTile product={p} />
          </Reveal>
        ))}
      </ul>

      {addOns.length > 0 && (
        <Section title="Make it a present" intro="Add these in your cart, to any order.">
          <ul className="grid gap-4 sm:grid-cols-2">
            {addOns.map((a, i) => (
              <Reveal as="li" key={a.id} delay={i * 90}>
                <AddOnCard addOn={a} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <Section
        title="Gift combos"
        intro="Ready-made sets, priced lower than buying each piece."
        action={
          <ButtonLink href="/combos" tone="quiet">
            All combos
            <ArrowRightIcon />
          </ButtonLink>
        }
      >
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {combos.slice(0, 3).map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 90}>
              <ComboCard combo={c} cover={templates[(i * 3) % templates.length]} tint={comboTints[i % comboTints.length]} />
            </Reveal>
          ))}
        </ul>
      </Section>
    </div>
  );
}

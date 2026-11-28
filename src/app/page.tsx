import { getCombos, getFaqs, getProducts, getReviews, getShippingRates, getTemplates } from "@/lib/catalog";
import { ButtonLink, Marquee, Reveal, Section } from "@/components/ds";
import { StepArt, type StepArtKind } from "@/components/art";
import { ProductTile, productCell } from "@/features/product/ProductTile";
import { SizeHero, type HeroFact } from "@/features/home/SizeHero";
import { TemplateShelf } from "@/features/home/TemplateShelf";
import { ComboCard, comboTints } from "@/features/combos/ComboCard";
import { FaqList } from "@/features/help/FaqList";
import { ArrowRightIcon, BookIcon, GiftIcon, SparkleIcon } from "@/components/ds/icons";

type Step = { who: "you" | "we"; title: string; body: string; art: StepArtKind; tilt: string; tape: string };

const steps: Step[] = [
  {
    who: "you",
    title: "Pick and personalise",
    body: "Choose the product, its size and the templates. Mix templates in one magazine.",
    art: "choose",
    tilt: "-rotate-2",
    tape: "rotate-3",
  },
  {
    who: "you",
    title: "Pay online",
    body: "UPI, cards or netbanking. Orders are prepaid, no cash on delivery.",
    art: "pay",
    tilt: "rotate-1",
    tape: "-rotate-2",
  },
  {
    who: "you",
    title: "Upload your photos",
    body: "Your order page opens with a slot for each product. Photos too small to print sharp get flagged.",
    art: "upload",
    tilt: "-rotate-1",
    tape: "rotate-2",
  },
  {
    who: "we",
    title: "We design it",
    body: "A designer lays your photos and words into the templates you picked.",
    art: "design",
    tilt: "rotate-2",
    tape: "-rotate-3",
  },
  {
    who: "you",
    title: "Approve the preview",
    body: "We send it on WhatsApp and email. Ask for changes; nothing prints until you say yes.",
    art: "approve",
    tilt: "-rotate-1",
    tape: "rotate-3",
  },
  {
    who: "we",
    title: "Printed and delivered",
    body: "Packed with any gift wrap or letter you added, shipped across India with WhatsApp updates.",
    art: "deliver",
    tilt: "rotate-1",
    tape: "-rotate-2",
  },
];

/*
 * How it works is a snake on wide screens: row one runs left to right, row two
 * right to left, so every arrow points at the next print. DOM order stays 1 to 6.
 * Narrow screens stack the prints with an arrow down between each.
 */
const stepPlace = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-1 lg:row-start-2",
];
const arrowDown = "left-1/2 -bottom-8 -translate-x-1/2 translate-y-1/2 rotate-90";
const arrowRight = `${arrowDown} lg:left-auto lg:bottom-auto lg:top-1/3 lg:-right-7 lg:translate-x-1/2 lg:-translate-y-1/2 lg:rotate-0`;
const arrowLeft = `${arrowDown} lg:bottom-auto lg:top-1/3 lg:-left-7 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-180`;
const stepArrow = [arrowRight, arrowRight, `${arrowDown} lg:-bottom-10`, arrowLeft, arrowLeft];

// Shelf placement: the magazine gets the big tile, the mouse pad the wide one.
const shelfSpan: Record<string, string> = {
  magazine: "col-span-2 sm:row-span-6",
  mousepad: "col-span-2 sm:col-span-4",
};
const shelfSelection: Record<string, Record<string, string>> = {
  mousepad: { shape: "desk" },
};

export default async function HomePage() {
  const [products, templates, combos, reviews, faqs, rates] = await Promise.all([
    getProducts(),
    getTemplates(),
    getCombos(),
    getReviews(),
    getFaqs(),
    getShippingRates(),
  ]);
  const heroTemplate = templates.find((t) => t.id === "t_firstdate") ?? templates[0];
  const half = Math.ceil(templates.length / 2);
  const stepCovers = templates.slice(0, 3);
  const facts: HeroFact[] = [
    { icon: "preview", label: "Preview before print" },
    { icon: "delivery", label: rates.standard === 0 ? "Free standard delivery" : "Delivery across India" },
    { icon: "templates", label: `${templates.length} magazine templates` },
  ];

  return (
    <>
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SizeHero template={heroTemplate} facts={facts} />
      </div>

      <Marquee label="What we print" className="bg-berry py-4 text-blush">
        {products.map((p) => (
          <span key={p.id} className="flex items-center gap-8 pr-8 font-display text-2xl italic sm:text-3xl">
            {p.name}
            <SparkleIcon size={22} className="text-pink" />
          </span>
        ))}
      </Marquee>

      <div className="mx-auto max-w-page px-5 sm:px-8">
        <Section id="products" title="Things we print" intro="Every piece is made to order with your photos.">
          <ul className="grain grid grid-cols-2 gap-3 rounded-slab bg-blush p-4 sm:grid-cols-4 sm:gap-5 sm:p-8">
            {products.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 70} className={`${productCell} ${shelfSpan[p.kind] ?? ""}`}>
                <ProductTile
                  product={p}
                  template={templates[5]}
                  selection={shelfSelection[p.kind]}
                  artClassName={p.kind === "magazine" ? "py-6" : p.kind === "mousepad" ? "mx-auto w-full max-w-2xl" : ""}
                  align={p.kind === "mousepad" ? "center" : "start"}
                />
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section
          id="combos"
          title="Gift combos"
          intro="Ready-made sets for the usual occasions, priced lower than buying each piece."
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

      <section aria-labelledby="templates-title" className="py-14 sm:py-20">
        <div className="mx-auto mb-8 flex max-w-page flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 id="templates-title" className="font-display text-2xl sm:text-3xl">
              {templates.length} magazine templates
            </h2>
            <p className="mt-3 text-ink-soft">Pick one for every few pages and mix them in the same magazine.</p>
          </div>
          <ButtonLink href="/templates" tone="quiet">
            Browse templates
            <ArrowRightIcon />
          </ButtonLink>
        </div>
        <div className="space-y-8">
          <TemplateShelf templates={templates.slice(0, half)} label="Templates, first row" />
          <TemplateShelf templates={templates.slice(half)} reverse label="Templates, second row" />
        </div>
      </section>

      <div className="mx-auto max-w-page px-5 sm:px-8">
        <Section id="how" title="How it works" intro="Every step from your camera roll to your door, and whose turn it is.">
          {/* Each step is a print taped to the board, like the polaroids on the footer. */}
          <ol className="grain mx-auto grid max-w-md gap-16 rounded-slab bg-blush px-8 py-12 sm:px-12 lg:max-w-none lg:grid-cols-3 lg:gap-x-14 lg:gap-y-20 lg:px-14 lg:py-16">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 90} className={`relative mx-auto w-full max-w-64 lg:max-w-none ${stepPlace[i]}`}>
                <div className={`relative ${s.tilt}`}>
                  <span aria-hidden className={`absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 bg-candy/85 ${s.tape}`} />
                  <div className="bg-sheet p-3 pb-4 shadow-print">
                    <div className="relative aspect-[4/3] bg-petal">
                      <StepArt kind={s.art} templates={stepCovers} />
                      <span
                        aria-hidden
                        className="riso absolute left-3 top-2 z-10 font-display text-5xl italic leading-none text-berry"
                      >
                        {i + 1}
                      </span>
                      <span
                        className={`absolute right-2.5 top-2.5 z-10 rounded-control px-2.5 py-0.5 text-2xs ${s.who === "you" ? "bg-sheet text-berry" : "bg-berry text-sheet"}`}
                      >
                        {s.who === "you" ? "Your step" : "Our step"}
                      </span>
                    </div>
                    <h3 className="mt-3 text-center font-display text-xl italic">{s.title}</h3>
                  </div>
                </div>
                <p className="mt-5 text-center text-sm text-ink-soft">{s.body}</p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className={`absolute z-20 grid size-10 place-items-center rounded-full bg-berry text-sheet ${stepArrow[i]}`}
                  >
                    <ArrowRightIcon size={18} />
                  </span>
                )}
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section id="reviews" title="What people say">
          <ul className="grid gap-10 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal as="li" key={r.id} delay={i * 90}>
                <figure>
                  <span aria-hidden className="riso block font-display text-5xl leading-none text-pink [--riso:var(--color-berry)]">
                    “
                  </span>
                  <blockquote className="-mt-4 font-display text-xl italic leading-snug">{r.quote}</blockquote>
                  <figcaption className="mt-4 text-sm text-ink-soft">
                    {r.name}, {r.city}. Bought the {r.product}.
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section
          id="faq"
          title="Questions"
          action={
            <ButtonLink href="/help" tone="quiet">
              Shipping and refunds
              <ArrowRightIcon />
            </ButtonLink>
          }
        >
          <FaqList faqs={faqs.slice(0, 4)} />
        </Section>

        <Reveal className="mb-20 mt-6">
          <div className="grain relative overflow-hidden rounded-slab bg-petal px-6 py-14 text-center sm:px-12 sm:py-20">
            <p className="riso mx-auto max-w-3xl font-display text-3xl italic leading-tight text-berry sm:text-4xl sm:leading-tight">
              Make something they keep on the shelf, not in the camera roll.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/products/magazine" size="lg">
                <BookIcon size={18} />
                Make a magazine
              </ButtonLink>
              <ButtonLink href="/combos" tone="secondary" size="lg">
                <GiftIcon size={18} />
                See gift combos
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}

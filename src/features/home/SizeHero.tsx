"use client";

import { useState } from "react";
import type { MagazineTemplate } from "@/types/catalog";
import { MagazineCover, SizeStack, type PaperSize } from "@/components/art";
import { ButtonLink } from "@/components/ds";
import { ArrowRightIcon, BookIcon, EyeIcon, TemplateIcon, TruckIcon } from "@/components/ds/icons";

const sizes: PaperSize[] = [
  { id: "a4", label: "A4", detail: "21 × 29.7 cm", scale: 1 },
  { id: "a5", label: "A5", detail: "14.8 × 21 cm", scale: 148 / 210 },
  { id: "a6", label: "Pocket", detail: "10.5 × 14.8 cm", scale: 105 / 210 },
];

const headline = ["Your photos,", "printed as", "a magazine"];

export interface SizeHeroProps {
  template: MagazineTemplate;
  /** Short facts shown under the buttons. */
  facts: HeroFact[];
}

/** A fact names its icon by key: icon components can't cross from the server page into this client component. */
export interface HeroFact {
  icon: keyof typeof factIcons;
  label: string;
}

const factIcons = { preview: EyeIcon, delivery: TruckIcon, templates: TemplateIcon };

export function SizeHero({ template, facts }: SizeHeroProps) {
  const [size, setSize] = useState("a5");
  const current = sizes.find((s) => s.id === size) ?? sizes[0];

  return (
    <section
      aria-labelledby="hero-title"
      className="grid items-center gap-12 pb-14 pt-8 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-20"
    >
      <div className="max-w-xl">
        <h1 id="hero-title" className="riso animate-register font-display text-3xl sm:text-4xl lg:text-5xl">
          {headline.map((line, i) => (
            <span key={line} className="block animate-rise" style={{ animationDelay: `${120 + i * 110}ms` }}>
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-md animate-rise text-lg text-ink-soft [animation-delay:480ms]">
          Pick a size, choose your templates and send us your photos. We design it, you approve it, and we print and
          ship it anywhere in India.
        </p>
        <div className="mt-8 flex animate-rise flex-wrap items-center gap-4 [animation-delay:580ms]">
          <ButtonLink href="/products/magazine" size="lg">
            <BookIcon size={18} />
            Make a magazine
          </ButtonLink>
          <ButtonLink href="/combos" tone="quiet">
            See gift combos
            <ArrowRightIcon />
          </ButtonLink>
        </div>
        <ul className="mt-10 flex animate-rise flex-wrap gap-2 text-sm [animation-delay:680ms]">
          {facts.map((f) => {
            const Icon = factIcons[f.icon];
            return (
              <li key={f.label} className="inline-flex items-center gap-2 rounded-control border border-ink/15 bg-sheet py-1.5 pl-2.5 pr-3">
                <Icon className="text-berry" />
                {f.label}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grain rounded-slab bg-icy px-6 pb-6 pt-8 sm:px-10 sm:pt-10">
        <p className="mb-5 text-center text-sm text-ink-soft" aria-live="polite">
          Drawn to scale: {current.label}, {current.detail}
        </p>
        <div className="mx-auto max-w-[21rem] animate-rise [animation-delay:200ms]">
          <SizeStack sizes={sizes} active={size}>
            <MagazineCover template={template} />
          </SizeStack>
        </div>

        <div role="group" aria-label="Compare sizes" className="mx-auto mt-8 grid max-w-sm grid-cols-3 gap-2">
          {sizes.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={size === s.id}
              onClick={() => setSize(s.id)}
              className="flex min-h-control flex-col items-center justify-center rounded-control border border-ink/20 bg-sheet px-2 py-1 text-sm leading-tight transition-colors hover:border-ink aria-pressed:border-berry aria-pressed:bg-berry aria-pressed:text-sheet"
            >
              <span className="font-medium">{s.label}</span>
              <span className="text-2xs opacity-75 sm:text-xs">{s.detail}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

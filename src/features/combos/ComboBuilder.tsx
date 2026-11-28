"use client";

import { useState } from "react";
import type { ComboView, MagazineTemplate } from "@/types/catalog";
import { MagazineCover, ProductArt } from "@/components/art";
import { Price } from "@/components/ds";
import { TemplatePicker } from "@/features/product/TemplatePicker";
import { AddComboButton } from "./AddComboButton";

export interface ComboBuilderProps {
  combo: ComboView;
  templates: MagazineTemplate[];
}

/** Combo page: shows every item and collects template picks for the magazine. */
export function ComboBuilder({ combo, templates }: ComboBuilderProps) {
  const magazine = combo.lines.find((l) => l.templatePicks > 0);
  const picks = magazine?.templatePicks ?? 0;
  const [templateIds, setTemplateIds] = useState<string[]>([]);
  const chosen = templateIds
    .map((id) => templates.find((t) => t.id === id))
    .filter((t): t is MagazineTemplate => Boolean(t));
  const missing = Math.max(0, picks - chosen.length);
  const cover = chosen[chosen.length - 1] ?? templates[0];

  return (
    <div className="grid gap-10 pb-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pb-0">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <ul className="grain grid grid-cols-2 gap-6 overflow-hidden rounded-slab bg-blush p-8 sm:p-10">
          {combo.lines.map((l, i) => (
            <li key={`${l.productId}-${i}`} className={l.kind === "magazine" ? "col-span-2" : ""}>
              {l.kind === "magazine" && cover ? (
                <div key={cover.id} className="mx-auto w-1/2 animate-pop-in">
                  <MagazineCover template={cover} />
                </div>
              ) : (
                <ProductArt kind={l.kind} selection={l.selection} seed={`combo-${combo.id}-${i}`} className="group" />
              )}
              <p className="mt-2 text-center text-sm">
                {l.name} <span className="text-ink-soft">{l.summary}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-sm text-ink-soft">{combo.occasion}</p>
        <h1 className="mt-1 animate-rise font-display text-3xl sm:text-4xl">{combo.name}</h1>
        <p className="mt-3 max-w-prose text-ink-soft">{combo.blurb}</p>
        <div className="mt-6">
          <Price amount={combo.price} compareAt={combo.listPrice} size="lg" />
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          You upload {combo.photos} photos after paying. We send a preview before printing.
        </p>

        {picks > 0 && (
          <div className="mt-8">
            <TemplatePicker templates={templates} picks={picks} value={templateIds} onChange={setTemplateIds} />
          </div>
        )}

        <div className="mt-8 hidden flex-wrap items-center gap-4 border-t border-line pt-6 lg:flex">
          <AddComboButton combo={combo} templates={chosen} disabled={missing > 0} size="lg" />
          {missing > 0 && (
            <p className="text-sm text-ink-soft">
              Choose {missing} more {missing === 1 ? "template" : "templates"} to add this combo.
            </p>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-sheet px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4">
          <div className="min-w-0 text-sm">
            <p className="truncate text-ink-soft">
              {missing > 0 ? `Choose ${missing} more ${missing === 1 ? "template" : "templates"}` : combo.name}
            </p>
            <Price amount={combo.price} />
          </div>
          <AddComboButton combo={combo} templates={chosen} disabled={missing > 0} />
        </div>
      </div>
    </div>
  );
}

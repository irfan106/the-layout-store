"use client";

import { useRef, useState } from "react";
import type { MagazineTemplate, Product, Selection } from "@/types/catalog";
import {
  defaultSelection,
  minPhotoPxFor,
  photosFor,
  priceFor,
  summarize,
  templatePicksFor,
} from "@/lib/pricing";
import { MagazineCover, ProductArt, SizeStack, type PaperSize } from "@/components/art";
import { Button, ChoiceGroup, Notice, Price } from "@/components/ds";
import { useAddToCart } from "@/features/cart/use-add-to-cart";
import { TemplatePicker } from "./TemplatePicker";
import { BagIcon, CheckIcon } from "@/components/ds/icons";

const paperScale: Record<string, number> = { a4: 1, a5: 148 / 210, a6: 105 / 210 };

export interface ConfiguratorProps {
  product: Product;
  templates: MagazineTemplate[];
}

export function Configurator({ product, templates }: ConfiguratorProps) {
  const [selection, setSelection] = useState<Selection>(() => defaultSelection(product));
  const [templateIds, setTemplateIds] = useState<string[]>([]);
  const [showMissing, setShowMissing] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const addToCart = useAddToCart();

  const picks = templatePicksFor(product, selection);
  const price = priceFor(product, selection);
  const photos = photosFor(product, selection);
  const missing = Math.max(0, picks - templateIds.length);

  function choose(groupId: string, valueId: string) {
    const next = { ...selection, [groupId]: valueId };
    setSelection(next);
    const nextPicks = templatePicksFor(product, next);
    if (templateIds.length > nextPicks) setTemplateIds(templateIds.slice(0, nextPicks));
  }

  function handleAdd() {
    if (missing > 0) {
      setShowMissing(true);
      pickerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      pickerRef.current?.querySelector<HTMLButtonElement>("button:not([disabled])")?.focus({ preventScroll: true });
      return;
    }
    const chosen = templates.filter((t) => templateIds.includes(t.id));
    addToCart({
      type: "product",
      refId: product.id,
      name: product.name,
      summary: summarize(product, selection),
      kind: product.kind,
      selection,
      templateIds,
      templateNames: chosen.map((t) => t.name),
      unitPrice: price,
      qty: 1,
      photos,
      minPhotoPx: minPhotoPxFor(product, selection),
    });
    setShowMissing(false);
  }

  const previewTemplate =
    templates.find((t) => t.id === templateIds[templateIds.length - 1]) ?? templates[0];
  const sizeGroup = product.options.find((g) => g.id === "size");
  const addLabel = missing > 0 ? `Choose ${missing} more ${missing === 1 ? "template" : "templates"}` : "Add to cart";

  return (
    <div className="grid gap-10 pb-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pb-0">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="grain relative overflow-hidden rounded-slab bg-blush p-8 sm:p-12">
          {product.kind === "magazine" && sizeGroup && previewTemplate ? (
            <div className="mx-auto max-w-[20rem] pt-6">
              <SizeStack
                sizes={sizeGroup.values.map<PaperSize>((v) => ({
                  id: v.id,
                  label: v.label,
                  scale: paperScale[v.id] ?? 1,
                }))}
                active={selection.size}
              >
                <div key={previewTemplate.id} className="animate-pop-in">
                  <MagazineCover template={previewTemplate} />
                </div>
              </SizeStack>
            </div>
          ) : (
            <ProductArt
              kind={product.kind}
              selection={selection}
              seed={`pdp-${product.slug}`}
              className="group mx-auto max-w-md"
            />
          )}
        </div>
      </div>

      <div>
        <h1 className="animate-rise font-display text-3xl sm:text-4xl">{product.name}</h1>
        <p className="mt-3 max-w-prose text-ink-soft">{product.description}</p>
        <div className="mt-6">
          <span key={price} className="inline-block animate-pop-in">
            <Price amount={price} size="lg" />
          </span>
        </div>

        <div className="mt-8 space-y-7">
          {product.options.map((g) => (
            <ChoiceGroup
              key={g.id}
              label={g.label}
              name={`${product.slug}-${g.id}`}
              value={selection[g.id]}
              onChange={(v) => choose(g.id, v)}
              options={g.values.map((v) => ({ value: v.id, label: v.label, detail: v.detail }))}
            />
          ))}

          {picks > 0 && (
            <div ref={pickerRef} className="scroll-mt-32 space-y-3">
              {showMissing && missing > 0 && (
                <Notice tone="warn">
                  Choose {missing} more {missing === 1 ? "template" : "templates"} before adding this to your cart.
                </Notice>
              )}
              <TemplatePicker
                templates={templates}
                picks={picks}
                value={templateIds}
                onChange={(ids) => {
                  setTemplateIds(ids);
                  if (ids.length >= picks) setShowMissing(false);
                }}
              />
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-line pt-6">
          <p className="text-sm text-ink-soft">
            You upload {photos} {photos === 1 ? "photo" : "photos"} after paying. We send a preview before printing.
          </p>
          <div className="mt-4 hidden lg:block">
            <Button type="button" size="lg" onClick={handleAdd}>
              <BagIcon size={18} />
              {addLabel}
            </Button>
          </div>
        </div>

        <ul className="mt-8 space-y-2 text-sm text-ink-soft">
          {product.details.map((d) => (
            <li key={d} className="flex gap-3">
              <CheckIcon className="mt-0.5 shrink-0 text-pink" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* Phones and tablets: the add button stays in reach while scrolling the options. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-sheet px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-sm text-ink-soft">{summarize(product, selection)}</p>
            <Price amount={price} />
          </div>
          <Button type="button" onClick={handleAdd}>
            <BagIcon />
            {addLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

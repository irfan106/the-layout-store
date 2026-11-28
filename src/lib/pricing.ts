import type { OptionValue, Product, Selection } from "@/types/catalog";

/** Pure pricing helpers. Shared by client and (later) server so both agree. */

export function defaultSelection(product: Product): Selection {
  return Object.fromEntries(product.options.map((g) => [g.id, g.values[0].id]));
}

function chosenValues(product: Product, selection: Selection): OptionValue[] {
  return product.options
    .map((g) => g.values.find((v) => v.id === selection[g.id]))
    .filter((v): v is OptionValue => Boolean(v));
}

export function priceFor(product: Product, selection: Selection): number {
  if (product.pricing.type === "matrix") {
    const key = product.pricing.keys.map((k) => selection[k]).join("|");
    return product.pricing.table[key] ?? 0;
  }
  return chosenValues(product, selection).reduce((sum, v) => sum + (v.delta ?? 0), product.pricing.base);
}

/** Lowest price across all option combinations, for "from ₹X" labels. */
export function fromPrice(product: Product): number {
  if (product.pricing.type === "matrix") return Math.min(...Object.values(product.pricing.table));
  return product.options.reduce(
    (sum, g) => sum + Math.min(...g.values.map((v) => v.delta ?? 0)),
    product.pricing.base,
  );
}

export function photosFor(product: Product, selection: Selection): number {
  return chosenValues(product, selection).reduce((sum, v) => sum + (v.photos ?? 0), product.basePhotos);
}

export function templatePicksFor(product: Product, selection: Selection): number {
  const rule = product.templateRule;
  if (!rule) return 0;
  return rule.picksPerValue[selection[rule.optionId]] ?? 0;
}

export function minPhotoPxFor(product: Product, selection: Selection): number {
  const spec = product.photoSpec;
  if (spec.optionId && spec.byValue) return spec.byValue[selection[spec.optionId]] ?? spec.default;
  return spec.default;
}

/** "A5, 12 pages" style summary of a selection. */
export function summarize(product: Product, selection: Selection): string {
  return product.options
    .map((g) => {
      const v = g.values.find((x) => x.id === selection[g.id]);
      if (!v) return null;
      return g.id === "pages" ? `${v.label} pages` : v.label;
    })
    .filter(Boolean)
    .join(", ");
}

import type { ComboView, Product } from "@/types/catalog";
import { dataSource } from "@/lib/api/http";
import { minPhotoPxFor, photosFor, priceFor, summarize, templatePicksFor } from "@/lib/pricing";
import { apiSource, mockSource } from "./source";

/**
 * Server-side catalogue access. Every read is cached with "use cache" so pages
 * prerender today and stay fast once the source is a real API.
 */
const source = dataSource === "api" ? apiSource : mockSource;

export async function getProducts(): Promise<Product[]> {
  "use cache";
  return source.products();
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  "use cache";
  return (await source.products()).find((p) => p.slug === slug);
}

export async function getTemplates() {
  "use cache";
  return source.templates();
}

export async function getAddOns() {
  "use cache";
  return source.addOns();
}

export async function getFaqs() {
  "use cache";
  return source.faqs();
}

export async function getReviews() {
  "use cache";
  return source.reviews();
}

export async function getShippingRates() {
  "use cache";
  return source.shippingRates();
}

export async function getCombo(slug: string): Promise<ComboView | undefined> {
  "use cache";
  return (await getCombos()).find((c) => c.slug === slug);
}

export async function getCombos(): Promise<ComboView[]> {
  "use cache";
  const [combos, products] = await Promise.all([source.combos(), source.products()]);
  const byId = new Map(products.map((p) => [p.id, p]));
  return combos.map((combo) => {
    const lines = combo.items.flatMap((item) => {
      const product = byId.get(item.productId);
      if (!product) return [];
      return [{ product, selection: item.selection }];
    });
    return {
      ...combo,
      listPrice: lines.reduce((sum, l) => sum + priceFor(l.product, l.selection), 0),
      photos: lines.reduce((sum, l) => sum + photosFor(l.product, l.selection), 0),
      minPhotoPx: Math.max(...lines.map((l) => minPhotoPxFor(l.product, l.selection))),
      needsTemplates: lines.some((l) => templatePicksFor(l.product, l.selection) > 0),
      lines: lines.map((l) => ({
        productId: l.product.id,
        name: l.product.name,
        summary: summarize(l.product, l.selection),
        kind: l.product.kind,
        selection: l.selection,
        templatePicks: templatePicksFor(l.product, l.selection),
      })),
    };
  });
}

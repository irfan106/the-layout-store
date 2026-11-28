import type {
  AddOn,
  Combo,
  Faq,
  MagazineTemplate,
  Product,
  Review,
  ShippingRates,
} from "@/types/catalog";
import { products } from "@/data/mock/products";
import { templates } from "@/data/mock/templates";
import { combos } from "@/data/mock/combos";
import { addOns, faqs, reviews, shippingRates } from "@/data/mock/content";
import { apiGet } from "@/lib/api/http";

/** Where catalogue data comes from. Add a CMS or database source by
 *  implementing this interface; pages never import mock files directly. */
export interface CatalogSource {
  products(): Promise<Product[]>;
  templates(): Promise<MagazineTemplate[]>;
  combos(): Promise<Combo[]>;
  addOns(): Promise<AddOn[]>;
  faqs(): Promise<Faq[]>;
  reviews(): Promise<Review[]>;
  shippingRates(): Promise<ShippingRates>;
}

export const mockSource: CatalogSource = {
  products: async () => products,
  templates: async () => templates,
  combos: async () => combos,
  addOns: async () => addOns,
  faqs: async () => faqs,
  reviews: async () => reviews,
  shippingRates: async () => shippingRates,
};

/** Expected REST shape for the future backend. */
export const apiSource: CatalogSource = {
  products: () => apiGet("/catalog/products"),
  templates: () => apiGet("/catalog/templates"),
  combos: () => apiGet("/catalog/combos"),
  addOns: () => apiGet("/catalog/add-ons"),
  faqs: () => apiGet("/content/faqs"),
  reviews: () => apiGet("/content/reviews"),
  shippingRates: () => apiGet("/checkout/shipping-rates"),
};

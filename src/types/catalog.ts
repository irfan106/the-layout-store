/**
 * Catalogue model. All of it is plain serialisable data so the same shapes can
 * come from mock files today and from an API / CMS / database later.
 */

export type ProductKind = "magazine" | "polaroid" | "mug" | "frame" | "cube" | "mousepad";

/** groupId -> valueId, e.g. { size: "a5", pages: "12" } */
export type Selection = Record<string, string>;

export interface OptionValue {
  id: string;
  label: string;
  detail?: string;
  /** Added to the base price (additive pricing only). */
  delta?: number;
  /** Extra photo slots this choice adds. */
  photos?: number;
}

export interface OptionGroup {
  id: string;
  label: string;
  values: OptionValue[];
}

export type Pricing =
  | { type: "additive"; base: number }
  /** Price looked up from a table keyed by option values joined with "|". */
  | { type: "matrix"; keys: string[]; table: Record<string, number> };

export interface TemplateRule {
  /** Which option decides how many templates the customer picks. */
  optionId: string;
  picksPerValue: Record<string, number>;
}

export interface PhotoSpec {
  /** Minimum long side in px for a sharp print, optionally per option value. */
  optionId?: string;
  byValue?: Record<string, number>;
  default: number;
}

export interface Product {
  id: string;
  slug: string;
  kind: ProductKind;
  name: string;
  tagline: string;
  description: string;
  options: OptionGroup[];
  pricing: Pricing;
  basePhotos: number;
  templateRule?: TemplateRule;
  photoSpec: PhotoSpec;
  details: string[];
  /** Used by the home shelf layout. */
  featured?: boolean;
}

export type TemplateLayout = "fullbleed" | "framed" | "split" | "grid" | "stripe";

export interface MagazineTemplate {
  id: string;
  name: string;
  mood: string;
  masthead: string;
  layout: TemplateLayout;
  palette: { bg: string; ink: string; accent: string };
  photoSeed: string;
}

export interface ComboItem {
  productId: string;
  selection: Selection;
}

export interface Combo {
  id: string;
  slug: string;
  name: string;
  occasion: string;
  blurb: string;
  items: ComboItem[];
  price: number;
}

/** Combo with derived fields, as the storefront shows it. */
export interface ComboLine {
  productId: string;
  name: string;
  summary: string;
  kind: ProductKind;
  selection: Selection;
  /** Templates the customer picks for this item, 0 when it has none. */
  templatePicks: number;
}

export interface ComboView extends Combo {
  listPrice: number;
  lines: ComboLine[];
  photos: number;
  /** Strictest print size across the items, for the low-resolution check. */
  minPhotoPx: number;
  needsTemplates: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  product: string;
  quote: string;
}

export interface ShippingRates {
  standard: number;
  express: number;
}

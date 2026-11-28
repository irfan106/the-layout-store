import type { Combo } from "@/types/catalog";

// PLACEHOLDER combos and prices.
export const combos: Combo[] = [
  {
    id: "c_birthday",
    slug: "birthday-box",
    name: "Birthday box",
    occasion: "Birthdays",
    blurb: "A magazine of their year, with polaroids for the wall.",
    items: [
      { productId: "p_magazine", selection: { size: "a5", pages: "12" } },
      { productId: "p_polaroid", selection: { pack: "10", format: "classic" } },
    ],
    price: 999,
  },
  {
    id: "c_pocket",
    slug: "pocket-love",
    name: "Pocket love",
    occasion: "Just because",
    blurb: "A small magazine that fits in a bag, plus mini polaroids.",
    items: [
      { productId: "p_magazine", selection: { size: "a6", pages: "8" } },
      { productId: "p_polaroid", selection: { pack: "10", format: "mini" } },
    ],
    price: 649,
  },
  {
    id: "c_anniversary",
    slug: "anniversary-set",
    name: "Anniversary set",
    occasion: "Anniversaries",
    blurb: "An A4 magazine of your years together and a framed favourite.",
    items: [
      { productId: "p_magazine", selection: { size: "a4", pages: "16" } },
      { productId: "p_frame", selection: { colour: "wood", style: "photo" } },
    ],
    price: 1899,
  },
  {
    id: "c_desk",
    slug: "desk-set",
    name: "Desk set",
    occasion: "Work from home",
    blurb: "A mug and a mouse pad with the faces they miss.",
    items: [
      { productId: "p_mug", selection: { type: "white", print: "single" } },
      { productId: "p_mousepad", selection: { shape: "rect" } },
    ],
    price: 549,
  },
  {
    id: "c_everything",
    slug: "everything-box",
    name: "Everything box",
    occasion: "Big moments",
    blurb: "Magazine, mug, photo cubes and polaroids in one gift box.",
    items: [
      { productId: "p_magazine", selection: { size: "a4", pages: "20" } },
      { productId: "p_mug", selection: { type: "magic", print: "single" } },
      { productId: "p_cube", selection: { pieces: "10" } },
      { productId: "p_polaroid", selection: { pack: "20", format: "classic" } },
    ],
    price: 2999,
  },
];

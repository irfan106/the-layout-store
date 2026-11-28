import type { Product } from "@/types/catalog";

// PLACEHOLDER PRICES. Replace with the client's real price list.

const magazineSizes = [
  { id: "a4", label: "A4", detail: "21 × 29.7 cm", base: 1099, perFourPages: 120, minPx: 3508 },
  { id: "a5", label: "A5", detail: "14.8 × 21 cm", base: 799, perFourPages: 90, minPx: 2480 },
  { id: "a6", label: "Pocket", detail: "10.5 × 14.8 cm", base: 549, perFourPages: 70, minPx: 1748 },
];
const magazinePages = [8, 12, 16, 20, 24, 28, 32, 36, 40];

const magazineTable: Record<string, number> = {};
for (const s of magazineSizes) {
  for (const p of magazinePages) {
    magazineTable[`${s.id}|${p}`] = s.base + ((p - 8) / 4) * s.perFourPages;
  }
}

export const products: Product[] = [
  {
    id: "p_magazine",
    slug: "magazine",
    kind: "magazine",
    name: "Photo magazine",
    tagline: "Your story as a glossy magazine",
    description:
      "Pick a size and page count, choose the templates you like, then send us your photos and words. We lay it out, send you a preview, and print once you approve.",
    featured: true,
    options: [
      {
        id: "size",
        label: "Size",
        values: magazineSizes.map((s) => ({ id: s.id, label: s.label, detail: s.detail })),
      },
      {
        id: "pages",
        label: "Pages",
        values: magazinePages.map((p) => ({
          id: String(p),
          label: String(p),
          photos: Math.round(p * 1.5),
        })),
      },
    ],
    pricing: { type: "matrix", keys: ["size", "pages"], table: magazineTable },
    basePhotos: 0,
    templateRule: {
      optionId: "pages",
      picksPerValue: Object.fromEntries(magazinePages.map((p) => [String(p), p / 4 + 1])),
    },
    photoSpec: {
      optionId: "size",
      byValue: Object.fromEntries(magazineSizes.map((s) => [s.id, s.minPx])),
      default: 2480,
    },
    details: [
      "170 gsm gloss pages, 300 gsm soft-touch cover",
      "Digital preview before printing",
      "Add captions, dates and a letter on any page",
    ],
  },
  {
    id: "p_polaroid",
    slug: "polaroids",
    kind: "polaroid",
    name: "Polaroids",
    tagline: "Classic white-border prints",
    description:
      "Instant-camera style prints with a thick bottom border for a caption. Packed in a kraft sleeve.",
    options: [
      {
        id: "pack",
        label: "Pack",
        values: [
          { id: "10", label: "10 prints", photos: 10 },
          { id: "20", label: "20 prints", delta: 150, photos: 20 },
          { id: "30", label: "30 prints", delta: 290, photos: 30 },
          { id: "50", label: "50 prints", delta: 530, photos: 50 },
        ],
      },
      {
        id: "format",
        label: "Format",
        values: [
          { id: "classic", label: "Classic", detail: "8.9 × 10.7 cm" },
          { id: "mini", label: "Mini", detail: "5.4 × 8.6 cm", delta: -40 },
        ],
      },
    ],
    pricing: { type: "additive", base: 199 },
    basePhotos: 0,
    photoSpec: { default: 1200 },
    details: ["Matte finish, writable border", "Caption printed or left blank"],
  },
  {
    id: "p_mug",
    slug: "mugs",
    kind: "mug",
    name: "Custom mug",
    tagline: "Your photo on a 330 ml ceramic mug",
    description:
      "Dishwasher-safe ceramic with your photo and text. Choose a single photo or a wraparound collage.",
    options: [
      {
        id: "type",
        label: "Mug",
        values: [
          { id: "white", label: "White" },
          { id: "colour", label: "Colour inside", delta: 80 },
          { id: "magic", label: "Magic", detail: "Photo appears with hot drinks", delta: 150 },
        ],
      },
      {
        id: "print",
        label: "Print",
        values: [
          { id: "single", label: "Single photo", photos: 1 },
          { id: "wrap", label: "Wraparound collage", delta: 50, photos: 3 },
        ],
      },
    ],
    pricing: { type: "additive", base: 349 },
    basePhotos: 0,
    photoSpec: { default: 1500 },
    details: ["330 ml ceramic", "Name or message up to 30 characters"],
  },
  {
    id: "p_frame",
    slug: "frames",
    kind: "frame",
    name: "A4 frame",
    tagline: "Framed print, ready to hang",
    description: "A4 print in a wall or desk frame, with a white mount around the photo.",
    options: [
      {
        id: "colour",
        label: "Frame",
        values: [
          { id: "black", label: "Black" },
          { id: "white", label: "White" },
          { id: "wood", label: "Natural wood", delta: 100 },
        ],
      },
      {
        id: "style",
        label: "Inside",
        values: [
          { id: "photo", label: "Photo only", photos: 1 },
          {
            id: "layout",
            label: "Designed layout",
            detail: "Photos, names and a date",
            delta: 120,
            photos: 4,
          },
        ],
      },
    ],
    pricing: { type: "additive", base: 699 },
    basePhotos: 0,
    photoSpec: { default: 3508 },
    details: ["21 × 29.7 cm print", "Acrylic front, wall hook and desk stand"],
  },
  {
    id: "p_cube",
    slug: "cubes",
    kind: "cube",
    name: "Photo cubes",
    tagline: "A set of photo blocks for a desk or shelf",
    description: "Wooden blocks wrapped with your photos. Choose how many pieces in the set.",
    options: [
      {
        id: "pieces",
        label: "Pieces",
        values: [
          { id: "10", label: "10 pieces", photos: 10 },
          { id: "20", label: "20 pieces", delta: 400, photos: 20 },
          { id: "30", label: "30 pieces", delta: 750, photos: 30 },
        ],
      },
    ],
    pricing: { type: "additive", base: 499 },
    basePhotos: 0,
    photoSpec: { default: 1200 },
    details: ["Gift box included", "One photo per piece"],
  },
  {
    id: "p_mousepad",
    slug: "mouse-pads",
    kind: "mousepad",
    name: "Custom mouse pad",
    tagline: "Your photo on your desk all day",
    description: "Soft fabric top, anti-slip rubber base, stitched edges.",
    options: [
      {
        id: "shape",
        label: "Shape",
        values: [
          { id: "rect", label: "Rectangle", detail: "24 × 20 cm" },
          { id: "round", label: "Round", detail: "22 cm" },
          { id: "desk", label: "Desk mat", detail: "80 × 30 cm", delta: 450 },
        ],
      },
    ],
    pricing: { type: "additive", base: 299 },
    basePhotos: 1,
    photoSpec: { default: 1600 },
    details: ["Stitched edges", "Machine washable"],
  },
];

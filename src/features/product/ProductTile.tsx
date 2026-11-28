import Link from "next/link";
import type { MagazineTemplate, Product, Selection } from "@/types/catalog";
import { fromPrice } from "@/lib/pricing";
import { ProductArt } from "@/components/art";
import { Price } from "@/components/ds";

/**
 * Class for the grid cell (usually a Reveal li) holding a ProductTile. The cell
 * and the tile are CSS subgrids over three rows of the parent grid (drawing,
 * name, tagline), so names and taglines line up across a row even when one of
 * them wraps. A cell spanning two tile rows uses row-span-6.
 */
export const productCell = "grid grid-rows-subgrid row-span-3 gap-y-0";

/**
 * A product drawn inside a dotted card, its starting price on a gift ribbon
 * across the top-left corner, name and tagline underneath, linking to its page. Why not ComboCard:
 * products have no saving or item list. Used by the home shelf and /gifts.
 */
export interface ProductTileProps {
  product: Product;
  /** Cover for the magazine drawing. */
  template?: MagazineTemplate;
  /** Option choices the drawing should show, e.g. the desk mat shape. */
  selection?: Selection;
  /** Layout of the drawing inside the tile. */
  artClassName?: string;
  /** Centre the name and tagline, for a tile that spans the whole row. */
  align?: "start" | "center";
}

export function ProductTile({ product, template, selection, artClassName, align = "start" }: ProductTileProps) {
  const text = align === "center" ? "text-center" : "";
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative row-span-full grid grid-rows-subgrid gap-y-0 rounded-panel border-2 border-dotted border-berry/45 p-4 transition-colors duration-300 ease-paper hover:border-berry sm:p-5"
    >
      {/* Gift ribbon across the top-left corner, carrying the price. It is cut by the card's own
          rounded edge (border included), so it reads as wrapping round to the back. Scaled from
          the corner on phones so it doesn't swallow the drawing. */}
      <div className="pointer-events-none absolute -inset-0.5 z-10 overflow-hidden rounded-panel">
        <div className="absolute inset-0 origin-top-left max-sm:scale-[.8]">
          <div className="absolute -left-[60px] top-[27px] w-[200px] -rotate-45 bg-berry py-[3px]">
            <div className="flex h-5 items-center justify-center border-y border-dashed border-candy/60">
              <Price amount={fromPrice(product)} prefix="from" tone="ribbon" />
            </div>
          </div>
        </div>
      </div>
      {/* The drawing takes every row but the last two and sits on their bottom. */}
      <div className="flex flex-col justify-end [grid-row:1/-3]">
        <ProductArt
          kind={product.kind}
          selection={selection}
          template={template}
          seed={`shelf-${product.slug}`}
          className={artClassName}
        />
      </div>
      <h3 className={`mt-4 font-display [grid-row:-3/-2] text-lg transition-colors group-hover:text-berry sm:text-xl ${text}`}>
        {product.name}
      </h3>
      <p className={`mt-0.5 text-sm [grid-row:-2/-1] text-ink-soft ${text}`}>{product.tagline}</p>
    </Link>
  );
}

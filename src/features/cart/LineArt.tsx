import type { MagazineTemplate } from "@/types/catalog";
import type { CartLine } from "@/types/order";
import { MagazineCover, ProductArt } from "@/components/art";

/** Small picture of a cart or order line. Used by the cart, checkout and order pages. */
export function LineArt({ line, templates }: { line: CartLine; templates: MagazineTemplate[] }) {
  const template = templates.find((t) => t.id === line.templateIds?.[0]) ?? templates[0];
  return (
    <div className="w-20 shrink-0 self-start rounded-field bg-blush p-2 sm:w-24">
      {line.kind === "magazine" && template ? (
        <MagazineCover template={template} className="mx-auto w-[78%]" />
      ) : (
        <ProductArt kind={line.kind} selection={line.selection} seed={`line-${line.refId}`} />
      )}
    </div>
  );
}

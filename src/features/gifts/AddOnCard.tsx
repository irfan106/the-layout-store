import type { AddOn } from "@/types/catalog";
import { Price } from "@/components/ds";

/** A white box tied with the raspberry ribbon used on product tiles. */
function WrapDrawing() {
  return (
    <div className="relative mt-2 size-14 rounded-print bg-sheet shadow-print">
      <span className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 bg-berry" />
      <span className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 bg-berry" />
      {/* bow */}
      <span className="absolute -top-3 left-1/2 size-4 -translate-x-[95%] -rotate-12 rounded-[50%_50%_10%_50%] border-[3px] border-berry" />
      <span className="absolute -top-3 left-1/2 size-4 -translate-x-[5%] rotate-12 rounded-[50%_50%_50%_10%] border-[3px] border-berry" />
    </div>
  );
}

/** A handwritten note, signed with a small kiss. */
function LetterDrawing() {
  return (
    <div className="relative h-16 w-13 -rotate-6 rounded-print bg-sheet px-2 pt-2.5 shadow-print">
      <div className="space-y-1.5">
        <span className="block h-px w-2/3 bg-ink/30" />
        <span className="block h-px bg-ink/30" />
        <span className="block h-px bg-ink/30" />
        <span className="block h-px w-4/5 bg-ink/30" />
      </div>
      <span className="absolute bottom-1 right-2 font-display text-xs italic text-berry">x</span>
    </div>
  );
}

const drawings: Record<string, () => React.JSX.Element> = {
  a_wrap: WrapDrawing,
  a_letter: LetterDrawing,
};

/**
 * One gift add-on for /gifts: a small drawing, name, what it includes and its
 * price, on the same dotted card as ProductTile. Add-ons are chosen in the cart,
 * so the card informs rather than links. Unknown add-ons get no drawing.
 */
export function AddOnCard({ addOn }: { addOn: AddOn }) {
  const Drawing = drawings[addOn.id];
  return (
    <div className="flex h-full items-center gap-5 rounded-panel border-2 border-dotted border-berry/45 bg-blush/60 p-4 sm:gap-6 sm:p-6">
      {Drawing && (
        <div aria-hidden className="grid size-24 shrink-0 place-items-center rounded-field bg-petal sm:size-28">
          <Drawing />
        </div>
      )}
      <div className="flex-1">
        <h3 className="font-display text-xl">{addOn.name}</h3>
        <p className="mt-0.5 text-sm text-ink-soft">{addOn.description}</p>
        {/* Narrow cards keep the price under the text; wide ones give it its own column. */}
        <p className="mt-2 text-berry lg:hidden">
          <Price amount={addOn.price} prefix="add for" size="lg" />
        </p>
      </div>
      <p className="hidden shrink-0 self-stretch border-l-2 border-dotted border-berry/30 pl-6 text-center text-berry lg:flex lg:flex-col lg:justify-center">
        <span className="text-xs text-ink-soft">add for</span>
        <Price amount={addOn.price} size="lg" />
      </p>
    </div>
  );
}

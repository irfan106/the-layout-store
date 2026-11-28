import type { MagazineTemplate, ProductKind, Selection } from "@/types/catalog";
import { Photo } from "@/components/ds";
import { MagazineCover } from "./MagazineCover";

export interface ProductArtProps {
  kind: ProductKind;
  /** Current option choices, so the drawing follows them (frame colour, mug type ...). */
  selection?: Selection;
  /** Cover template for magazines. */
  template?: MagazineTemplate;
  seed?: string;
  className?: string;
}

/**
 * Drawn product mock-ups built from CSS and placeholder photos. Stands in for
 * product photography until the client supplies real shots.
 */
export function ProductArt({ kind, selection = {}, template, seed = kind, className }: ProductArtProps) {
  return <div className={`@container relative ${className ?? ""}`}>{draw(kind, selection, seed, template)}</div>;
}

function draw(kind: ProductKind, sel: Selection, seed: string, template?: MagazineTemplate) {
  switch (kind) {
    case "magazine":
      return template ? (
        <div className="mx-auto w-[72%] transition-transform duration-500 ease-paper group-hover:-translate-y-1.5">
          <MagazineCover template={template} />
        </div>
      ) : null;
    case "polaroid":
      return <PolaroidFan seed={seed} mini={sel.format === "mini"} />;
    case "mug":
      return <Mug seed={seed} type={sel.type ?? "white"} wrap={sel.print === "wrap"} />;
    case "frame":
      return <Frame seed={seed} colour={sel.colour ?? "black"} layout={sel.style === "layout"} />;
    case "cube":
      return <Cubes seed={seed} />;
    case "mousepad":
      return <MousePad seed={seed} shape={sel.shape ?? "rect"} />;
  }
}

function Polaroid({ seed, className, caption }: { seed: string; className?: string; caption?: string }) {
  return (
    <div className={`absolute bg-sheet p-[4.5%] pb-[16%] shadow-print transition-transform duration-500 ease-paper ${className ?? ""}`}>
      <div className="aspect-square overflow-hidden bg-line">
        <Photo seed={seed} width={360} height={360} />
      </div>
      {caption && (
        <p className="absolute inset-x-0 bottom-[4%] text-center font-display text-[4.5cqw] italic">{caption}</p>
      )}
    </div>
  );
}

function PolaroidFan({ seed, mini }: { seed: string; mini: boolean }) {
  const w = mini ? "w-[38%]" : "w-[46%]";
  return (
    <div className="relative aspect-square">
      <Polaroid seed={`${seed}-a`} className={`${w} left-[6%] top-[18%] -rotate-[9deg] group-hover:-translate-x-[8%] group-hover:-rotate-[17deg]`} />
      <Polaroid seed={`${seed}-b`} className={`${w} right-[6%] top-[14%] rotate-[8deg] group-hover:translate-x-[8%] group-hover:rotate-[16deg]`} />
      <Polaroid seed={`${seed}-c`} className={`${w} left-[27%] top-[26%] -rotate-[1deg] group-hover:-translate-y-[6%]`} caption="goa, 2025" />
    </div>
  );
}

function Mug({ seed, type, wrap }: { seed: string; type: string; wrap: boolean }) {
  const magic = type === "magic";
  return (
    <div className="relative aspect-square transition-transform duration-500 ease-paper group-hover:-translate-y-1.5">
      {/* handle */}
      <div
        className={`absolute right-[13%] top-[34%] h-[30%] w-[20%] rounded-[45%] border-[4.5cqw] ${
          magic ? "border-ink" : "border-sheet"
        } shadow-print`}
      />
      {/* body */}
      <div
        className={`absolute left-[16%] top-[22%] h-[60%] w-[56%] overflow-hidden rounded-b-[18%] rounded-t-[4%] shadow-print ${
          magic ? "bg-ink" : "bg-sheet"
        }`}
      >
        <div className={`absolute inset-y-[14%] ${wrap ? "inset-x-0 flex gap-[3%]" : "inset-x-[14%]"}`}>
          {wrap ? (
            [1, 2, 3].map((n) => (
              <div key={n} className="h-full flex-1 overflow-hidden">
                <Photo seed={`${seed}-${n}`} width={160} height={260} />
              </div>
            ))
          ) : (
            <div className={`h-full overflow-hidden ${magic ? "opacity-15 transition-opacity duration-1000 group-hover:opacity-100" : ""}`}>
              <Photo seed={seed} width={300} height={300} />
            </div>
          )}
        </div>
      </div>
      {/* rim */}
      <div
        className={`absolute left-[16%] top-[18.5%] h-[8%] w-[56%] rounded-[50%] border-[1cqw] ${
          magic ? "border-ink bg-ink-soft" : "border-sheet"
        } ${type === "colour" ? "bg-pink" : magic ? "" : "bg-mug-rim"}`}
      />
    </div>
  );
}

const frameColour: Record<string, string> = {
  black: "bg-frame-black",
  white: "bg-frame-white",
  wood: "bg-frame-wood",
};

function Frame({ seed, colour, layout }: { seed: string; colour: string; layout: boolean }) {
  return (
    <div
      className={`mx-auto aspect-[210/297] w-[68%] p-[3.5cqw] shadow-print transition-transform duration-500 ease-paper group-hover:-translate-y-1.5 ${frameColour[colour] ?? frameColour.black}`}
    >
      <div className="h-full bg-sheet p-[6cqw]">
        {layout ? (
          <div className="grid h-full grid-cols-2 grid-rows-[1fr_1fr_auto] gap-[1.5cqw]">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="overflow-hidden">
                <Photo seed={`${seed}-${n}`} width={240} height={300} />
              </div>
            ))}
            <p className="col-span-2 pt-[1cqw] text-center font-display text-[4.5cqw] italic">Riya and Kabir, 14.02.2024</p>
          </div>
        ) : (
          <div className="h-full overflow-hidden">
            <Photo seed={seed} width={420} height={600} />
          </div>
        )}
      </div>
    </div>
  );
}

function Cube({ seed, className }: { seed: string; className: string }) {
  const face = "absolute inset-0 overflow-hidden border border-sheet/70";
  return (
    <div className={`absolute [transform-style:preserve-3d] ${className}`}>
      <div className="relative h-full w-full [transform-style:preserve-3d] [transform:rotateX(-24deg)_rotateY(-40deg)]">
        <div className={`${face} [transform:translateZ(calc(var(--s)/2))]`}>
          <Photo seed={`${seed}-1`} width={240} height={240} />
        </div>
        <div className={`${face} [transform:rotateY(90deg)_translateZ(calc(var(--s)/2))] brightness-90`}>
          <Photo seed={`${seed}-2`} width={240} height={240} />
        </div>
        <div className={`${face} [transform:rotateX(90deg)_translateZ(calc(var(--s)/2))] brightness-110`}>
          <Photo seed={`${seed}-3`} width={240} height={240} />
        </div>
      </div>
    </div>
  );
}

function Cubes({ seed }: { seed: string }) {
  return (
    <div className="relative aspect-square transition-transform duration-500 ease-paper [perspective:900px] group-hover:-translate-y-1.5">
      <Cube seed={seed} className="left-[29%] top-[30%] h-[42%] w-[42%] [--s:42cqw]" />
    </div>
  );
}

function MousePad({ seed, shape }: { seed: string; shape: string }) {
  const shapes: Record<string, string> = {
    rect: "aspect-[6/5] w-[78%] rounded-[6%]",
    round: "aspect-square w-[70%] rounded-full",
    desk: "aspect-[8/3] w-[94%] rounded-[4%]",
  };
  return (
    <div className={`flex items-center justify-center ${shape === "desk" ? "aspect-[2/1]" : "aspect-square"}`}>
      <div
        className={`overflow-hidden border-[1.2cqw] border-ink shadow-print transition-transform duration-500 ease-paper group-hover:-translate-y-1.5 ${
          shapes[shape] ?? shapes.rect
        }`}
      >
        <Photo seed={seed} width={600} height={500} />
      </div>
    </div>
  );
}

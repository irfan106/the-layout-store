import type { CSSProperties } from "react";
import type { MagazineTemplate } from "@/types/catalog";
import { Photo } from "@/components/ds";

export interface MagazineCoverProps {
  template: MagazineTemplate;
  className?: string;
}

/**
 * Renders a magazine cover for a template, at any width, keeping A-series
 * proportions. Type sizes use container units so covers scale as one piece.
 */
export function MagazineCover({ template, className }: MagazineCoverProps) {
  const { bg, ink, accent } = template.palette;
  const style = { backgroundColor: bg, color: ink, "--riso": accent } as CSSProperties;
  const seed = template.photoSeed;

  return (
    <div
      role="img"
      aria-label={`${template.name} magazine cover`}
      style={style}
      className={`@container relative aspect-[210/297] overflow-hidden rounded-print shadow-print ${className ?? ""}`}
    >
      {template.layout === "fullbleed" && (
        <>
          <div className="absolute inset-0">
            <Photo seed={`${seed}-1`} width={630} height={891} />
          </div>
          <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/35 to-transparent" />
          <Masthead text={template.masthead} max={23} className="absolute left-[6cqw] top-[5cqw]" />
          <CoverLines className="absolute bottom-[6cqw] left-[6cqw] text-sheet" />
        </>
      )}

      {template.layout === "framed" && (
        <>
          <Masthead text={template.masthead} max={21} className="absolute left-[7cqw] top-[6cqw]" />
          <div className="absolute inset-x-[7cqw] bottom-[16cqw] top-[36cqw] overflow-hidden">
            <Photo seed={`${seed}-1`} width={540} height={620} />
          </div>
          <CoverLines className="absolute bottom-[5cqw] left-[7cqw]" />
        </>
      )}

      {template.layout === "split" && (
        <>
          <div className="absolute inset-x-0 top-0 h-[64%] overflow-hidden">
            <Photo seed={`${seed}-1`} width={630} height={570} />
          </div>
          <Masthead text={template.masthead} max={25} className="absolute bottom-[14cqw] left-[6cqw]" />
          <CoverLines className="absolute bottom-[5cqw] left-[6cqw]" />
        </>
      )}

      {template.layout === "grid" && (
        <>
          <div className="absolute inset-[5cqw] grid grid-cols-2 gap-[2.5cqw]">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="overflow-hidden">
                <Photo seed={`${seed}-${n}`} width={300} height={420} />
              </div>
            ))}
          </div>
          <div style={{ backgroundColor: bg }} className="absolute inset-x-0 top-[38%] px-[6cqw] py-[3cqw]">
            <Masthead text={template.masthead} max={24} />
          </div>
        </>
      )}

      {template.layout === "stripe" && (
        <>
          <div style={{ backgroundColor: accent }} className="absolute inset-y-0 left-0 w-[24%]" />
          <div className="absolute bottom-[6cqw] left-[3cqw] top-[6cqw] flex items-end">
            <Masthead
              text={template.masthead}
              max={17} className="[writing-mode:vertical-rl] rotate-180"
              style={{ color: bg }}
            />
          </div>
          <div className="absolute bottom-[14cqw] left-[30%] right-[6cqw] top-[6cqw] overflow-hidden">
            <Photo seed={`${seed}-1`} width={460} height={760} />
          </div>
          <CoverLines className="absolute bottom-[5cqw] left-[30%]" />
        </>
      )}
    </div>
  );
}

function Masthead({
  text,
  max,
  className,
  style,
}: {
  text: string;
  /** Largest size in cqw; longer words shrink so they fit the cover width. */
  max: number;
  className?: string;
  style?: CSSProperties;
}) {
  const fit = 84 / (text.length * 0.62);
  return (
    <p
      aria-hidden
      style={{ ...style, fontSize: `${Math.min(max, fit)}cqw` }}
      className={`riso font-display font-semibold italic leading-[0.85] tracking-[-0.02em] whitespace-nowrap ${className ?? ""}`}
    >
      {text}
    </p>
  );
}

function CoverLines({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`text-[3.6cqw] leading-tight ${className ?? ""}`}>
      <p className="font-medium">Issue 01</p>
      <p className="opacity-80">The story so far</p>
    </div>
  );
}

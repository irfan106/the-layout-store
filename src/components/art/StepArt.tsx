import type { ReactNode } from "react";
import type { MagazineTemplate } from "@/types/catalog";
import { Photo } from "@/components/ds";
import { CheckIcon, UploadIcon } from "@/components/ds/icons";
import { MagazineCover } from "./MagazineCover";

export type StepArtKind = "choose" | "pay" | "upload" | "design" | "approve" | "deliver";

export interface StepArtProps {
  kind: StepArtKind;
  /** Covers fanned out in the "choose" scene; the first three are used. */
  templates?: MagazineTemplate[];
  className?: string;
}

/**
 * Small drawn scenes for the home "How it works" prints. Each fills its parent
 * (the coloured picture of a print) and sizes itself in container units, so a
 * scene scales as one piece. Drawings sit in the lower middle, leaving the top
 * corners free for the step number and the whose-step pill. Decorative only.
 */
export function StepArt({ kind, templates = [], className }: StepArtProps) {
  return (
    <div aria-hidden className={`@container absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {scenes[kind](templates)}
    </div>
  );
}

/** A phone, the frame and screen shared by the pay and upload scenes. */
function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`absolute aspect-[9/17] w-[27cqw] rounded-[4.5cqw] bg-jet p-[1.4cqw] shadow-print ${className ?? ""}`}>
      <div className="relative h-full overflow-hidden rounded-[3.2cqw] bg-sheet">
        <span className="absolute left-1/2 top-[2.5%] h-[2.5%] w-[30%] -translate-x-1/2 rounded-control bg-jet" />
        {children}
      </div>
    </div>
  );
}

const scenes: Record<StepArtKind, (templates: MagazineTemplate[]) => ReactNode> = {
  // Three template covers fanned out, the middle one picked.
  choose: (templates) => {
    const [a, b, c] = templates;
    return (
      <div className="absolute inset-x-0 bottom-[7%] flex items-end justify-center">
        {a && <MagazineCover template={a} className="-mr-[5cqw] w-[24cqw] -rotate-[11deg]" />}
        {b && <MagazineCover template={b} className="z-10 mb-[3cqw] w-[26cqw] ring-[0.8cqw] ring-berry" />}
        {c && <MagazineCover template={c} className="-ml-[5cqw] w-[24cqw] rotate-[11deg]" />}
      </div>
    );
  },

  // A bank card behind a phone showing the payment tick.
  pay: () => (
    <>
      <div className="absolute bottom-[16%] left-[50%] aspect-[1.6] w-[34cqw] rotate-[14deg] rounded-[2.5cqw] bg-berry p-[3cqw] shadow-print">
        <span className="block h-[22%] w-[18%] rounded-[1cqw] bg-candy" />
        <span className="mt-[18%] block h-[1.2cqw] w-[70%] rounded-control bg-sheet/50" />
        <span className="mt-[1.5cqw] block h-[1.2cqw] w-[40%] rounded-control bg-sheet/50" />
      </div>
      <Phone className="bottom-[-6%] left-[28%] -rotate-[6deg]">
        <div className="flex h-full flex-col items-center justify-center gap-[2.5cqw] px-[3cqw]">
          <span className="grid size-[11cqw] place-items-center rounded-full bg-berry text-sheet">
            <CheckIcon className="size-[6.5cqw]" />
          </span>
          <span className="font-display text-[4.5cqw] italic leading-none text-berry">Paid</span>
          <span className="block h-[1cqw] w-[70%] rounded-control bg-line" />
          <span className="block h-[1cqw] w-[45%] rounded-control bg-line" />
        </div>
      </Phone>
    </>
  ),

  // A phone gallery going up, with a progress bar.
  upload: () => (
    <>
      <Phone className="bottom-[-8%] left-1/2 -translate-x-1/2 rotate-[4deg]">
        <div className="grid grid-cols-2 gap-[1cqw] px-[2cqw] pt-[8cqw]">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="aspect-square overflow-hidden rounded-[0.8cqw] bg-line">
              <Photo seed={`step-upload-${n}`} width={120} height={120} />
            </div>
          ))}
        </div>
        <div className="mx-[2cqw] mt-[3cqw] h-[1.6cqw] overflow-hidden rounded-control bg-line">
          <span className="block h-full w-[70%] rounded-control bg-berry" />
        </div>
      </Phone>
      <span className="absolute bottom-[50%] left-[61%] grid size-[11cqw] place-items-center rounded-full bg-berry text-sheet shadow-print">
        <UploadIcon className="size-[6cqw]" />
      </span>
    </>
  ),

  // An open spread on the designer's desk, one photo selected.
  design: () => (
    <div className="absolute bottom-[9%] left-[57%] flex w-[60cqw] -translate-x-1/2 -rotate-[3deg] shadow-print">
      <div className="aspect-[210/297] flex-1 bg-sheet p-[2cqw]">
        <div className="h-[72%] overflow-hidden">
          <Photo seed="step-design-1" width={240} height={300} />
        </div>
        <span className="mt-[2cqw] block h-[1cqw] w-[80%] rounded-control bg-ink/25" />
        <span className="mt-[1.2cqw] block h-[1cqw] w-[55%] rounded-control bg-ink/25" />
      </div>
      <span className="w-px bg-line" />
      <div className="flex aspect-[210/297] flex-1 flex-col gap-[1.5cqw] bg-sheet p-[2cqw]">
        <span className="font-display text-[3.8cqw] italic leading-none text-berry">Us, lately</span>
        <div className="relative h-[38%] outline-dashed outline-[0.5cqw] outline-offset-[0.8cqw] outline-berry">
          <div className="h-full overflow-hidden">
            <Photo seed="step-design-2" width={240} height={160} />
          </div>
          <span className="absolute -left-[2cqw] -top-[2cqw] size-[1.8cqw] bg-berry" />
          <span className="absolute -right-[2cqw] -top-[2cqw] size-[1.8cqw] bg-berry" />
          <span className="absolute -bottom-[2cqw] -left-[2cqw] size-[1.8cqw] bg-berry" />
          <span className="absolute -bottom-[2cqw] -right-[2cqw] size-[1.8cqw] bg-berry" />
        </div>
        <div className="mt-[1cqw] h-[30%] overflow-hidden">
          <Photo seed="step-design-3" width={240} height={140} />
        </div>
      </div>
    </div>
  ),

  // Our preview in a chat, and your go-ahead.
  approve: () => (
    <>
      <div className="absolute left-[27%] top-[22%] w-[40cqw] -rotate-[2deg] rounded-[3cqw] rounded-bl-[0.5cqw] bg-sheet p-[1.8cqw] shadow-print">
        <div className="flex gap-[0.8cqw]">
          <div className="aspect-[3/4] flex-1 overflow-hidden">
            <Photo seed="step-approve-1" width={150} height={200} />
          </div>
          <div className="aspect-[3/4] flex-1 overflow-hidden">
            <Photo seed="step-approve-2" width={150} height={200} />
          </div>
        </div>
        <span className="mt-[1.5cqw] block text-[3.2cqw] leading-tight text-ink-soft">Your preview is ready</span>
      </div>
      <div className="absolute bottom-[10%] right-[12%] flex rotate-[2deg] items-end gap-[1.2cqw] rounded-[3cqw] rounded-br-[0.5cqw] bg-berry px-[3cqw] py-[2cqw] text-sheet shadow-print">
        <span className="text-[3.8cqw] leading-tight">Love it, print it!</span>
        <span className="flex text-candy">
          <CheckIcon className="size-[3.6cqw]" />
          <CheckIcon className="-ml-[2.2cqw] size-[3.6cqw]" />
        </span>
      </div>
    </>
  ),

  // A taped parcel with its shipping label.
  deliver: () => (
    <div className="absolute bottom-[9%] left-1/2 h-[36cqw] w-[52cqw] -translate-x-1/2 -rotate-[4deg] rounded-[1cqw] bg-frame-wood shadow-print">
      <span className="absolute inset-y-0 left-[40%] w-[9cqw] bg-candy/80" />
      <span className="absolute inset-x-0 top-[38%] h-px bg-ink/15" />
      <div className="absolute bottom-[12%] right-[8%] w-[22cqw] rotate-[3deg] rounded-[0.6cqw] bg-sheet p-[1.6cqw]">
        <span className="block font-display text-[3.2cqw] italic leading-none text-berry">To: you</span>
        <span className="mt-[1.2cqw] block h-[0.8cqw] w-[85%] rounded-control bg-ink/25" />
        <span className="mt-[0.8cqw] block h-[0.8cqw] w-[60%] rounded-control bg-ink/25" />
        <span className="mt-[1.4cqw] flex h-[4cqw] gap-[0.5cqw]">
          {[2, 1, 3, 1, 2, 1, 1, 3, 1, 2].map((w, i) => (
            <span key={i} className="h-full bg-ink" style={{ width: `${w * 0.35}cqw` }} />
          ))}
        </span>
      </div>
    </div>
  ),
};

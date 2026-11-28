import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Photo } from "@/components/ds";
import { ChatIcon, ClockIcon, InstagramIcon, MailIcon, TruckIcon } from "@/components/ds/icons";

const { contact } = siteConfig;

// Polaroids taped over the top edge, like prints stuck to a studio wall.
const pinned = [
  { seed: "footer-wall-1", tilt: "-rotate-[5deg]", tape: "rotate-[6deg]", extra: "" },
  { seed: "footer-wall-2", tilt: "rotate-[3deg] mt-4", tape: "-rotate-[4deg]", extra: "" },
  { seed: "footer-wall-3", tilt: "-rotate-[2deg] mt-1", tape: "rotate-[3deg]", extra: "hidden sm:block" },
];

/** Decorative barcode for the back cover, derived from the brand name so it stays stable. */
function Barcode({ text }: { text: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const ch of `*${text}*`) {
    const code = ch.charCodeAt(0);
    for (let b = 0; b < 4; b++) {
      const w = ((code >> b) & 1) + 1;
      if (b % 2 === 0) bars.push({ x, w });
      x += w + 1;
    }
  }
  return (
    <svg aria-hidden viewBox={`0 0 ${x} 24`} preserveAspectRatio="none" className="h-10 w-36 fill-current">
      {bars.map((bar, i) => (
        <rect key={i} x={bar.x} width={bar.w} height="24" />
      ))}
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto pt-20">
      <div className="@container grain overflow-x-clip bg-jet text-sheet">
        <div aria-hidden className="mx-auto flex max-w-page justify-end gap-4 px-5 sm:gap-6 sm:px-8">
          {pinned.map((p) => (
            <div key={p.seed} className={`relative -mt-14 w-24 sm:-mt-16 sm:w-32 ${p.tilt} ${p.extra}`}>
              <span className={`absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 bg-candy/85 ${p.tape}`} />
              <div className="bg-sheet p-1.5 pb-6 shadow-print">
                <Photo seed={p.seed} width={260} height={260} className="aspect-square" />
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto grid max-w-page gap-10 px-5 pt-10 sm:grid-cols-[1.4fr_1fr_1fr] sm:px-8">
          <div className="max-w-sm">
            <p className="font-display text-2xl italic leading-snug sm:text-3xl">{siteConfig.tagline}.</p>
            <p className="mt-4 text-sm text-sheet/70">Every piece is made to order. You see the design on WhatsApp before we print.</p>
          </div>
          <nav aria-labelledby="footer-shop">
            <h2 id="footer-shop" className="mb-3 font-display text-xl italic text-pink">
              Shop
            </h2>
            <ul className="space-y-2 text-sm text-sheet/80">
              <li><Link href="/products/magazine" className="hover:text-pink">Photo magazines</Link></li>
              <li><Link href="/products/polaroids" className="hover:text-pink">Polaroids</Link></li>
              <li><Link href="/gifts" className="hover:text-pink">Gifts</Link></li>
              <li><Link href="/combos" className="hover:text-pink">Gift combos</Link></li>
              <li><Link href="/templates" className="hover:text-pink">Templates</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 font-display text-xl italic text-pink">Talk to us</h2>
            <ul className="space-y-2 text-sm text-sheet/80">
              <li><a href={`https://wa.me/${contact.whatsapp}`} className="inline-flex items-center gap-2.5 hover:text-pink"><ChatIcon className="text-pink" />WhatsApp {contact.whatsappDisplay}</a></li>
              <li><a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 hover:text-pink"><MailIcon className="text-pink" />{contact.email}</a></li>
              <li><a href={`https://instagram.com/${contact.instagram}`} className="inline-flex items-center gap-2.5 hover:text-pink"><InstagramIcon className="text-pink" />Instagram @{contact.instagram}</a></li>
              <li className="inline-flex items-center gap-2.5"><ClockIcon className="text-pink" />{contact.hours}</li>
              <li><Link href="/help" className="inline-flex items-center gap-2.5 hover:text-pink"><TruckIcon className="text-pink" />Shipping, cancellation and refunds</Link></li>
            </ul>
          </div>
        </div>

        {/* Masthead set across the whole back cover */}
        <p aria-hidden className="riso mt-12 whitespace-nowrap text-center font-display text-[15cqw] font-semibold italic leading-[1.05]">
          {siteConfig.name}
        </p>

        <div className="mx-auto flex max-w-page flex-wrap items-end justify-between gap-4 border-t border-sheet/15 px-5 py-5 text-xs text-sheet/60 sm:px-8">
          <p>© {siteConfig.name}. Printed and packed in India.</p>
          <div className="text-sheet/80">
            <Barcode text={siteConfig.name} />
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { getFaqs } from "@/lib/catalog";
import { siteConfig } from "@/config/site";
import { FaqList } from "@/features/help/FaqList";
import { BanIcon, HelpIcon, ShieldIcon, TruckIcon, type IconComponent } from "@/components/ds/icons";

export const metadata: Metadata = { title: "Help, shipping and refunds" };

// PLACEHOLDER policy text. The client must confirm the real terms before launch.
const policyIcons: Record<string, IconComponent> = { shipping: TruckIcon, cancellation: BanIcon, refunds: ShieldIcon };

const policies = [
  {
    id: "shipping",
    title: "Shipping",
    body: [
      `Standard delivery takes ${siteConfig.shipping.standardDays}, including design, your approval and printing. Express takes ${siteConfig.shipping.expressDays}.`,
      "We ship across India. You get the tracking number on WhatsApp and SMS when your order leaves us.",
    ],
  },
  {
    id: "cancellation",
    title: "Cancellation",
    body: [
      "You can cancel within 4 hours of paying, before design starts. Message us with your order number.",
      "Once design has started, personalised orders cannot be cancelled.",
    ],
  },
  {
    id: "refunds",
    title: "Damage and refunds",
    body: [
      "Personalised products cannot be returned. If something arrives damaged or misprinted, send an unboxing video or photos within 48 hours and we reprint it free.",
      "Approved refunds go back to the original payment method within 5 to 7 working days.",
    ],
  },
];

export default async function HelpPage() {
  const faqs = await getFaqs();
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Help</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        WhatsApp {siteConfig.contact.whatsappDisplay}, {siteConfig.contact.hours}. Email {siteConfig.contact.email}.
      </p>

      <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="faq-title">
          <h2 id="faq-title" className="mb-4 flex items-center gap-3 font-display text-2xl">
            <HelpIcon size={24} className="text-pink" />
            Questions
          </h2>
          <FaqList faqs={faqs} />
        </section>
        <div className="space-y-10">
          {policies.map((p) => {
            const Icon = policyIcons[p.id];
            return (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`}>
              <h2 id={`${p.id}-title`} className="flex items-center gap-3 font-display text-xl">
                {Icon && <Icon size={20} className="text-pink" />}
                {p.title}
              </h2>
              {p.body.map((para) => (
                <p key={para} className="mt-3 text-ink-soft">{para}</p>
              ))}
            </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

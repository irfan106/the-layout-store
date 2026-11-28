import type { AddOn, Faq, Review } from "@/types/catalog";

export const addOns: AddOn[] = [
  { id: "a_wrap", name: "Gift wrap", description: "Tissue, ribbon and a tag", price: 49 },
  { id: "a_letter", name: "Handwritten letter", description: "Send us the words, we write it out", price: 79 },
];

export const shippingRates = { standard: 0, express: 99 } as const;

export const faqs: Faq[] = [
  {
    q: "How do I send my photos?",
    a: "After you pay, your order page opens with a slot for each product. Upload straight from your phone gallery and add a note for the designer.",
  },
  {
    q: "Will I see the design before it prints?",
    a: "Yes. We send a digital preview on WhatsApp and email, and print only after you approve it.",
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery takes 10 to 12 days including design and printing. Express takes 6 to 8 days.",
  },
  {
    q: "Which photos print well?",
    a: "Original photos from your phone camera. Screenshots and photos saved from WhatsApp are often too small, and the upload page flags them.",
  },
  {
    q: "Can I cancel my order?",
    a: "Within 4 hours of paying, before design starts. Personalised products cannot be returned after that.",
  },
  {
    q: "What if it arrives damaged?",
    a: "Send an unboxing video or photos within 48 hours of delivery and we reprint it free.",
  },
];

// SAMPLE reviews for the preview build only. Replace with real ones before launch.
export const reviews: Review[] = [
  {
    id: "r1",
    name: "Sample customer",
    city: "Pune",
    product: "A5 photo magazine",
    quote: "She read every page twice, then made me read it out loud.",
  },
  {
    id: "r2",
    name: "Sample customer",
    city: "Jaipur",
    product: "Birthday box",
    quote: "The polaroids went straight on the wall. The magazine lives on her desk.",
  },
  {
    id: "r3",
    name: "Sample customer",
    city: "Bengaluru",
    product: "Magic mug",
    quote: "He thought it was a plain black mug until he poured his chai.",
  },
];

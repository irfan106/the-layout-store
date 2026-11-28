/**
 * Brand + business settings. Everything brand-specific lives here so the
 * client's real name, contact details and policies drop in without code edits.
 */
export const siteConfig = {
  name: "The Layout",
  tagline: "Photo magazines and keepsakes, printed in India",
  description:
    "Turn your phone photos into printed magazines, polaroids, mugs, frames and gifts.",
  currency: "INR",
  contact: {
    whatsapp: "910000000000", // placeholder
    whatsappDisplay: "+91 00000 00000",
    email: "hello@example.com",
    instagram: "thelayout.prints", // placeholder handle
    hours: "Mon to Sat, 10 am to 7 pm",
  },
  shipping: {
    standardDays: "10 to 12 days",
    expressDays: "6 to 8 days",
  },
} as const;

/**
 * Central Vatreena configuration.
 *
 * IMPORTANT: This is the single source of truth for contact details.
 * Replace the placeholder WhatsApp number below with the official Vatreena
 * number before shipping to production. Every WhatsApp CTA across the site
 * reads from `siteConfig.whatsappNumber`, so you only change it here once.
 *
 * The number must be in full international format, digits only, no "+",
 * spaces or dashes. Example for Egypt: "201001234567".
 */
export const siteConfig = {
  brandName: "Vatreena",
  // TODO: replace with the official Vatreena WhatsApp number (placeholder).
  whatsappNumber: "201000000000",
  email: "hello@vatreena.com",
  instagram: "https://instagram.com/vatreena",
  facebook: "https://facebook.com/vatreena",
  city: {
    en: "Asyut, Egypt",
    ar: "أسيوط، مصر",
  },
  establishedYear: "2023",
} as const

export type Language = "ar" | "en"

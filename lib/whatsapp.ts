import { siteConfig, type Language } from "./site-config"

/**
 * Build a wa.me deep link with a pre-filled, language-aware message.
 * Pass the raw (un-encoded) message; encoding is handled here.
 */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** Generic "book or request a private event" message. */
export function generalBookingMessage(lang: Language): string {
  return lang === "ar"
    ? "مرحباً Vatreena، أرغب في الحجز أو طلب فعالية خاصة."
    : "Hello Vatreena, I would like to book a workshop or request a private event."
}

/** Workshop-specific booking message including the workshop name and date. */
export function workshopBookingMessage(lang: Language, workshopName: string, date: string): string {
  return lang === "ar"
    ? `أرغب في الحجز في ورشة ${workshopName} يوم ${date}.`
    : `I would like to book the ${workshopName} workshop on ${date}.`
}

/** Private event inquiry message assembled from the form fields. */
export function privateEventMessage(
  lang: Language,
  data: {
    name: string
    phone: string
    eventType: string
    date: string
    attendees: string
    location: string
    ageGroup: string
    notes: string
  },
): string {
  if (lang === "ar") {
    return [
      "مرحباً Vatreena، أرغب في طلب فعالية خاصة بالتفاصيل التالية:",
      `• الاسم: ${data.name}`,
      `• رقم الهاتف: ${data.phone}`,
      `• نوع الفعالية: ${data.eventType}`,
      `• التاريخ المفضل: ${data.date}`,
      `• عدد الحضور: ${data.attendees}`,
      `• المكان المفضل: ${data.location}`,
      `• الفئة العمرية: ${data.ageGroup}`,
      data.notes ? `• ملاحظات: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  }
  return [
    "Hello Vatreena, I would like to request a private event with these details:",
    `• Name: ${data.name}`,
    `• Phone: ${data.phone}`,
    `• Event type: ${data.eventType}`,
    `• Preferred date: ${data.date}`,
    `• Number of attendees: ${data.attendees}`,
    `• Preferred location: ${data.location}`,
    `• Age group: ${data.ageGroup}`,
    data.notes ? `• Notes: ${data.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n")
}

export { siteConfig }

"use client"

import { useLanguage } from "@/lib/language-context"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { WhatsAppIcon } from "./whatsapp-icon"

/** Persistent floating WhatsApp button. Positioned to avoid covering content. */
export function WhatsAppButton() {
  const { lang, dict } = useLanguage()
  const label = dict.whatsappFloat[lang]

  return (
    <a
      href={whatsappUrl(generalBookingMessage(lang))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-3 text-secondary-foreground shadow-lg shadow-foreground/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40 end-4 sm:bottom-6 sm:end-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">{label}</span>
    </a>
  )
}

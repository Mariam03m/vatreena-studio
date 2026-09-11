"use client"

import { CalendarClock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { workshops } from "@/lib/content"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { SectionKicker } from "@/components/section-kicker"
import { WorkshopCard } from "@/components/workshop-card"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export function WorkshopsSection() {
  const { lang, dict } = useLanguage()

  return (
    <section id="workshops" className="scroll-mt-24 bg-secondary/5">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
          <SectionKicker>{dict.workshops.kicker[lang]}</SectionKicker>
          <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            {dict.workshops.title[lang]}
          </h2>
          <p className="text-pretty text-muted-foreground">{dict.workshops.subtitle[lang]}</p>
        </div>

        {workshops.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
            {workshops.map((workshop) => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-secondary/12 text-secondary">
              <CalendarClock className="size-7" aria-hidden />
            </span>
            <p className="text-pretty text-muted-foreground">{dict.workshops.empty[lang]}</p>
            <CtaLink
              href={whatsappUrl(generalBookingMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
            >
              <WhatsAppIcon className="size-4" />
              {dict.common.contactWhatsapp[lang]}
            </CtaLink>
          </div>
        )}
      </div>
    </section>
  )
}

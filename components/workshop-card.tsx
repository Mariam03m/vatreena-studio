"use client"

import Image from "next/image"
import { Calendar, Clock, MapPin, Hourglass, Tag, Users2, Check } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { type Workshop } from "@/lib/content"
import { whatsappUrl, workshopBookingMessage } from "@/lib/whatsapp"
import { CtaLink } from "./cta-link"
import { WhatsAppIcon } from "./whatsapp-icon"

export function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const { lang, dict } = useLanguage()
  const w = dict.workshops

  const meta = [
    { icon: Calendar, label: w.date[lang], value: workshop.date[lang] },
    { icon: Clock, label: w.time[lang], value: workshop.time[lang] },
    {
      icon: MapPin,
      label: w.location[lang],
      value: workshop.location ? workshop.location[lang] : w.locationAfterBooking[lang],
    },
    { icon: Hourglass, label: w.duration[lang], value: workshop.duration[lang] },
    { icon: Users2, label: w.ageGroup[lang], value: workshop.ageGroup[lang] },
    {
      icon: Tag,
      label: w.price[lang],
      value: workshop.price ? workshop.price[lang] : w.priceOnBooking[lang],
    },
  ]

  const bookMessage = workshopBookingMessage(lang, workshop.title[lang], workshop.date[lang])

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg hover:shadow-foreground/5">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
        <Image
          src={workshop.image || "/placeholder.svg"}
          alt={workshop.title[lang]}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        {typeof workshop.seats === "number" && (
          <span className="absolute end-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow">
            {workshop.seats} {dict.workshops.seatsLeft[lang]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-xl font-bold text-foreground">{workshop.title[lang]}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {workshop.description[lang]}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-2xl bg-muted/60 p-4">
          {meta.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <item.icon className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden />
              <div className="min-w-0">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground/70">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium text-foreground">{item.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div>
          <p className="mb-2 text-sm font-semibold text-foreground">
            {dict.workshops.includes[lang]}
          </p>
          <ul className="flex flex-col gap-1.5">
            {workshop.includes[lang].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="size-4 shrink-0 text-secondary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <CtaLink
          href={whatsappUrl(bookMessage)}
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          className="mt-auto w-full"
        >
          <WhatsAppIcon className="size-4" />
          {dict.common.bookOnWhatsapp[lang]}
        </CtaLink>
      </div>
    </article>
  )
}

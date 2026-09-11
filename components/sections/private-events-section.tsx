"use client"

import Image from "next/image"
import { Cake, Building2, School, PartyPopper } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SectionKicker } from "@/components/section-kicker"
import { PrivateEventForm } from "@/components/private-event-form"

export function PrivateEventsSection() {
  const { lang, dict } = useLanguage()

  const highlights = [
    { icon: Cake, label: { ar: "أعياد ميلاد", en: "Birthdays" } },
    { icon: School, label: { ar: "مدارس وجامعات", en: "Schools & universities" } },
    { icon: Building2, label: { ar: "شركات", en: "Companies" } },
    { icon: PartyPopper, label: { ar: "مناسبات خاصة", en: "Private occasions" } },
  ]

  return (
    <section id="private-events" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div className="flex flex-col gap-6">
            <SectionKicker>{dict.privateEvents.kicker[lang]}</SectionKicker>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              {dict.privateEvents.title[lang]}
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {dict.privateEvents.subtitle[lang]}
            </p>

            <ul className="grid grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <h.icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{h.label[lang]}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-2 hidden aspect-[3/2] overflow-hidden rounded-3xl border-4 border-card shadow-lg shadow-foreground/10 lg:block">
              <Image
                src="/images/event-group.png"
                alt={
                  lang === "ar"
                    ? "مجموعة تستمتع بفعالية فنية جماعية"
                    : "A group enjoying a creative event together"
                }
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </div>

          <PrivateEventForm />
        </div>
      </div>
    </section>
  )
}

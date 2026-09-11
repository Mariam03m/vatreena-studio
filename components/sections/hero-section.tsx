"use client"

import Image from "next/image"
import { Sparkles, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { BrandCharacter } from "@/components/brand-character"

export function HeroSection() {
  const { lang, dict } = useLanguage()

  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft brand wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary/10 via-background to-background"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:pb-24 lg:pt-16">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-secondary">
            <Sparkles className="size-4" aria-hidden />
            {dict.hero.badge[lang]}
          </span>

          <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
            {dict.hero.title[lang]}
          </h1>

          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {dict.hero.subtitle[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <CtaLink href="#workshops" variant="primary" size="lg">
              {dict.common.viewWorkshops[lang]}
            </CtaLink>
            <CtaLink
              href={whatsappUrl(generalBookingMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
            >
              <WhatsAppIcon className="size-5" />
              {dict.common.bookOnWhatsapp[lang]}
            </CtaLink>
          </div>

          <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70">
            <MapPin className="size-4 text-primary" aria-hidden />
            {dict.hero.note[lang]}
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-4 border-card bg-muted shadow-xl shadow-foreground/10 sm:aspect-square">
            <Image
              src="/images/hero-workshop.png"
              alt={
                lang === "ar"
                  ? "أيادٍ ترسم وتبدع في ورشة فنية"
                  : "Hands painting and creating in an art workshop"
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* mascot accent */}
          <div className="absolute -bottom-6 start-[-1rem] w-28 rounded-3xl border-4 border-card bg-brand-cream p-2 shadow-lg shadow-foreground/10 sm:w-32 lg:start-[-2rem]">
            <BrandCharacter alt="" priority />
          </div>

          {/* est. badge */}
          <div className="absolute -top-4 end-[-0.5rem] rotate-6 rounded-2xl border-2 border-foreground/10 bg-accent px-4 py-2 text-center shadow-md lg:end-[-1rem]">
            <p className="font-display text-lg font-extrabold leading-none text-accent-foreground">2023</p>
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-accent-foreground/70">
              Est.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

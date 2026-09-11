"use client"

import Image from "next/image"
import { Quote, MessageSquareHeart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { testimonials } from "@/lib/content"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { SectionKicker } from "@/components/section-kicker"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export function TestimonialsSection() {
  const { lang, dict } = useLanguage()

  return (
    <section className="bg-secondary/5">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
          <SectionKicker>{dict.testimonials.kicker[lang]}</SectionKicker>
          <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            {dict.testimonials.title[lang]}
          </h2>
        </div>

        {testimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm"
              >
                <Quote className="size-8 text-secondary/40" aria-hidden />
                <blockquote className="flex-1 text-pretty leading-relaxed text-foreground">
                  {item.quote[lang]}
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                  {item.image && (
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name[lang]}
                      width={44}
                      height={44}
                      className="size-11 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="text-sm font-bold text-foreground">{item.name[lang]}</p>
                    <p className="text-xs text-muted-foreground">{item.eventType[lang]}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-secondary/12 text-secondary">
              <MessageSquareHeart className="size-7" aria-hidden />
            </span>
            <p className="text-pretty text-muted-foreground">{dict.testimonials.empty[lang]}</p>
            <CtaLink
              href={whatsappUrl(generalBookingMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
              variant="soft"
            >
              <WhatsAppIcon className="size-4 text-secondary" />
              {dict.common.contactWhatsapp[lang]}
            </CtaLink>
          </div>
        )}
      </div>
    </section>
  )
}

"use client"

import { Mail, MapPin } from "lucide-react"
import { FacebookIcon } from "@/components/facebook-icon"
import { InstagramIcon } from "@/components/instagram-icon"
import { useLanguage } from "@/lib/language-context"
import { siteConfig } from "@/lib/site-config"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { SectionKicker } from "@/components/section-kicker"
import { CtaLink } from "@/components/cta-link"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export function ContactSection() {
  const { lang, dict } = useLanguage()

  const channels = [
    { icon: InstagramIcon, label: "Instagram", href: siteConfig.instagram },
    { icon: FacebookIcon, label: "Facebook", href: siteConfig.facebook },
    { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  ]

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="overflow-hidden rounded-[2.5rem] border border-border bg-gradient-to-br from-secondary/12 via-card to-primary/10 p-8 sm:p-12 lg:p-16">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <SectionKicker>{dict.contact.kicker[lang]}</SectionKicker>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
              {dict.contact.title[lang]}
            </h2>
            <p className="text-pretty text-lg text-muted-foreground">
              {dict.contact.subtitle[lang]}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <CtaLink
                href={whatsappUrl(generalBookingMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
              >
                <WhatsAppIcon className="size-5" />
                {dict.common.contactWhatsapp[lang]}
              </CtaLink>
              <CtaLink href="#private-events" variant="primary" size="lg">
                {dict.common.requestEvent[lang]}
              </CtaLink>
            </div>

            <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70">
              <MapPin className="size-4 text-primary" aria-hidden />
              {siteConfig.city[lang]}
            </p>

            <div className="flex items-center gap-3 pt-2">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-foreground/15 bg-card text-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
                >
                  <c.icon className="size-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

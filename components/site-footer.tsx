"use client"

import { Mail, MapPin } from "lucide-react"
import { FacebookIcon } from "./facebook-icon"
import { InstagramIcon } from "./instagram-icon"
import { useLanguage } from "@/lib/language-context"
import { siteConfig } from "@/lib/site-config"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { Logo } from "./logo"
import { WhatsAppIcon } from "./whatsapp-icon"

export function SiteFooter() {
  const { lang, dict } = useLanguage()

  const links = [
    { href: "#workshops", label: dict.nav.workshops[lang] },
    { href: "#private-events", label: dict.nav.privateEvents[lang] },
    { href: "#how-it-works", label: dict.nav.howItWorks[lang] },
    { href: "#about", label: dict.nav.about[lang] },
    { href: "#contact", label: dict.nav.contact[lang] },
  ]

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo className="h-20" />
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
            {dict.footer.tagline[lang]}
          </p>
          <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-secondary" aria-hidden />
            {siteConfig.city[lang]}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-foreground">{dict.footer.quickLinks[lang]}</h3>
          <ul className="flex flex-col gap-2.5">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-foreground">{dict.footer.followUs[lang]}</h3>
          <div className="flex flex-col gap-3">
            <a
              href={whatsappUrl(generalBookingMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <WhatsAppIcon className="size-4 text-secondary" />
              WhatsApp
            </a>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <InstagramIcon className="size-4 text-secondary" />
              Instagram
            </a>
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <FacebookIcon className="size-4 text-secondary" />
              Facebook
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 text-secondary" aria-hidden />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. {dict.footer.rights[lang]}.
          </p>
          <p>
            {lang === "ar" ? "صُنع بحب في أسيوط" : "Made with love in Asyut"} · Est.{" "}
            {siteConfig.establishedYear}
          </p>
        </div>
      </div>
    </footer>
  )
}

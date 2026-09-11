"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { whatsappUrl, generalBookingMessage } from "@/lib/whatsapp"
import { Logo } from "./logo"
import { LanguageSwitcher } from "./language-switcher"
import { CtaLink } from "./cta-link"
import { WhatsAppIcon } from "./whatsapp-icon"

export function SiteHeader() {
  const { lang, dict } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const links = [
    { href: "#workshops", label: dict.nav.workshops[lang] },
    { href: "#private-events", label: dict.nav.privateEvents[lang] },
    { href: "#how-it-works", label: dict.nav.howItWorks[lang] },
    { href: "#about", label: dict.nav.about[lang] },
    { href: "#contact", label: dict.nav.contact[lang] },
  ]

  return (
    <header
      className={
        "sticky top-0 z-40 w-full transition-colors " +
        (scrolled ? "border-b border-border bg-background/90 backdrop-blur" : "bg-transparent")
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a href="#top" className="flex items-center" aria-label={dict.nav.home[lang]}>
          <Logo className="h-11 sm:h-12" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={dict.common.menu[lang]}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <CtaLink
            href={whatsappUrl(generalBookingMessage(lang))}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
          >
            <WhatsAppIcon className="size-4" />
            {dict.common.bookNow[lang]}
          </CtaLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
            aria-label={dict.common.menu[lang]}
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 end-0 flex w-[min(20rem,85vw)] flex-col gap-6 bg-background p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo className="h-11" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                aria-label={dict.common.close[lang]}
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav className="flex flex-col gap-1" aria-label={dict.common.menu[lang]}>
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <CtaLink
              href={whatsappUrl(generalBookingMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
              onClick={() => setOpen(false)}
              className="mt-auto w-full"
            >
              <WhatsAppIcon className="size-5" />
              {dict.common.bookNow[lang]}
            </CtaLink>
          </div>
        </div>
      )}
    </header>
  )
}

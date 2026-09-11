"use client"

import {
  Palette,
  Flower2,
  NotebookPen,
  CakeSlice,
  Scissors,
  Baby,
  GraduationCap,
  Users,
  type LucideIcon,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { services } from "@/lib/content"
import { SectionKicker } from "@/components/section-kicker"

const iconMap: Record<string, LucideIcon> = {
  Palette,
  Flower2,
  NotebookPen,
  CakeSlice,
  Scissors,
  Baby,
  GraduationCap,
  Users,
}

export function ServicesSection() {
  const { lang, dict } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
        <SectionKicker>{dict.services.kicker[lang]}</SectionKicker>
        <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          {dict.services.title[lang]}
        </h2>
        <p className="text-pretty text-muted-foreground">{dict.services.subtitle[lang]}</p>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
        {services.map((service) => {
          const Icon = iconMap[service.icon] ?? Palette
          return (
            <li
              key={service.id}
              className="group flex flex-col gap-3 rounded-3xl border border-border bg-card p-5 transition-colors hover:border-secondary/50 hover:bg-secondary/5"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-secondary/12 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                {service.title[lang]}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description[lang]}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

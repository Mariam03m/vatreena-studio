"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { SectionKicker } from "@/components/section-kicker"
import { BrandCharacter } from "@/components/brand-character"

export function AboutSection() {
  const { lang, dict } = useLanguage()

  const stats = [
    { value: "8+", label: { ar: "أنواع من الورش", en: "Workshop types" } },
    { value: "2023", label: { ar: "بدأنا رحلتنا", en: "Our journey began" } },
    { value: "∞", label: { ar: "أماكن نصل إليها", en: "Places we reach" } },
  ]

  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border-4 border-card bg-secondary/10 shadow-xl shadow-foreground/10">
              <Image
                src="/images/workshop-handmade.png"
                alt={
                  lang === "ar"
                    ? "أدوات وخامات فنية على طاولة ورشة"
                    : "Art supplies and materials on a workshop table"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 end-[-1rem] w-24 rounded-3xl border-4 border-card bg-brand-cream p-2 shadow-lg shadow-foreground/10 sm:w-28">
              <BrandCharacter alt="" />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <SectionKicker>{dict.about.kicker[lang]}</SectionKicker>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              {dict.about.title[lang]}
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {dict.about.body[lang]}
            </p>

            <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <dt className="font-display text-3xl font-extrabold text-primary">{stat.value}</dt>
                  <dd className="text-sm text-muted-foreground">{stat.label[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

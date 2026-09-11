"use client"

import { MessageCircle, CalendarCheck, Palette } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SectionKicker } from "@/components/section-kicker"

export function ProcessSection() {
  const { lang, dict } = useLanguage()

  const steps = [
    {
      icon: MessageCircle,
      title: { ar: "راسلنا", en: "Message us" },
      body: {
        ar: "أرسل لنا فكرتك أو مناسبتك على واتساب ونتفق على التفاصيل.",
        en: "Send us your idea or occasion on WhatsApp and we agree on the details.",
      },
    },
    {
      icon: CalendarCheck,
      title: { ar: "نجهّز الورشة", en: "We plan it" },
      body: {
        ar: "نحضّر الخامات والأدوات ونحدد الموعد والمكان المناسب لك.",
        en: "We prepare the materials and tools and set the time and place that suits you.",
      },
    },
    {
      icon: Palette,
      title: { ar: "نبدع معاً", en: "We create together" },
      body: {
        ar: "نأتي إليك وننفّذ التجربة الفنية كاملة — أنت فقط استمتع.",
        en: "We come to you and run the whole creative experience — you just enjoy.",
      },
    },
  ]

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-brand-teal text-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-cream/10 px-4 py-1.5 text-sm font-semibold text-brand-cream">
            <span aria-hidden className="size-1.5 rounded-full bg-brand-green" />
            {dict.process.kicker[lang]}
          </span>
          <h2 className="text-balance font-display text-3xl font-extrabold sm:text-4xl">
            {dict.process.title[lang]}
          </h2>
          <p className="text-pretty text-brand-cream/75">{dict.process.subtitle[lang]}</p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={i}
              className="relative flex flex-col gap-4 rounded-3xl border border-brand-cream/15 bg-brand-cream/5 p-6"
            >
              <span className="absolute end-6 top-6 font-display text-5xl font-extrabold text-brand-cream/10">
                {i + 1}
              </span>
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand-green text-brand-teal">
                <step.icon className="size-7" aria-hidden />
              </span>
              <h3 className="font-display text-xl font-bold">{step.title[lang]}</h3>
              <p className="text-sm leading-relaxed text-brand-cream/75">{step.body[lang]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

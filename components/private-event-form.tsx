"use client"

import { useState } from "react"
import { CheckCircle2, PartyPopper } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { eventTypes } from "@/lib/content"
import { whatsappUrl, privateEventMessage } from "@/lib/whatsapp"
import { CtaLink } from "./cta-link"
import { WhatsAppIcon } from "./whatsapp-icon"

type FormState = {
  name: string
  phone: string
  eventType: string
  date: string
  attendees: string
  location: string
  ageGroup: string
  notes: string
}

const initial: FormState = {
  name: "",
  phone: "",
  eventType: "",
  date: "",
  attendees: "",
  location: "",
  ageGroup: "",
  notes: "",
}

export function PrivateEventForm() {
  const { lang, dict } = useLanguage()
  const f = dict.privateEvents.fields
  const v = dict.privateEvents.validation

  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const update = (key: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = v.required[lang]
    if (!form.phone.trim()) next.phone = v.required[lang]
    else if (!/^[\d\s()+-]{6,}$/.test(form.phone.trim())) next.phone = v.phone[lang]
    if (!form.eventType) next.eventType = v.required[lang]
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const selectedType = eventTypes.find((t) => t.id === form.eventType)
  const message = privateEventMessage(lang, {
    ...form,
    eventType: selectedType ? selectedType.label[lang] : form.eventType,
  })

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-secondary/30 bg-secondary/5 p-8 text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-secondary/15 text-secondary">
          <PartyPopper className="size-8" aria-hidden />
        </span>
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-2xl font-bold text-foreground">
            {dict.privateEvents.successTitle[lang]}
          </h3>
          <p className="text-pretty text-muted-foreground">
            {dict.privateEvents.successBody[lang]}
          </p>
        </div>
        <CtaLink
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          size="lg"
          className="w-full sm:w-auto"
        >
          <WhatsAppIcon className="size-5" />
          {dict.privateEvents.openWhatsapp[lang]}
        </CtaLink>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-foreground/70 underline-offset-4 hover:underline"
        >
          {dict.privateEvents.editAgain[lang]}
        </button>
      </div>
    )
  }

  const fieldClass =
    "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-secondary focus-visible:ring-4 focus-visible:ring-secondary/20"
  const labelClass = "mb-1.5 block text-sm font-semibold text-foreground"
  const errorClass = "mt-1 text-xs font-medium text-destructive"

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-2xl font-bold text-foreground">
          {dict.privateEvents.formTitle[lang]}
        </h3>
        <p className="text-sm text-muted-foreground">{dict.privateEvents.formSubtitle[lang]}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pe-name" className={labelClass}>
            {f.name[lang]}
          </label>
          <input
            id="pe-name"
            type="text"
            value={form.name}
            onChange={(e) => update("name")(e.target.value)}
            className={fieldClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "pe-name-error" : undefined}
          />
          {errors.name && (
            <p id="pe-name-error" className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pe-phone" className={labelClass}>
            {f.phone[lang]}
          </label>
          <input
            id="pe-phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            value={form.phone}
            onChange={(e) => update("phone")(e.target.value)}
            className={fieldClass}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "pe-phone-error" : undefined}
          />
          {errors.phone && (
            <p id="pe-phone-error" className={errorClass}>
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pe-type" className={labelClass}>
            {f.eventType[lang]}
          </label>
          <select
            id="pe-type"
            value={form.eventType}
            onChange={(e) => update("eventType")(e.target.value)}
            className={fieldClass}
            aria-invalid={!!errors.eventType}
            aria-describedby={errors.eventType ? "pe-type-error" : undefined}
          >
            <option value="" disabled>
              {f.select[lang]}
            </option>
            {eventTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label[lang]}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p id="pe-type-error" className={errorClass}>
              {errors.eventType}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pe-date" className={labelClass}>
            {f.date[lang]}{" "}
            <span className="font-normal text-muted-foreground/70">({f.optional[lang]})</span>
          </label>
          <input
            id="pe-date"
            type="text"
            value={form.date}
            onChange={(e) => update("date")(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="pe-attendees" className={labelClass}>
            {f.attendees[lang]}{" "}
            <span className="font-normal text-muted-foreground/70">({f.optional[lang]})</span>
          </label>
          <input
            id="pe-attendees"
            type="text"
            inputMode="numeric"
            value={form.attendees}
            onChange={(e) => update("attendees")(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="pe-ageGroup" className={labelClass}>
            {f.ageGroup[lang]}{" "}
            <span className="font-normal text-muted-foreground/70">({f.optional[lang]})</span>
          </label>
          <input
            id="pe-ageGroup"
            type="text"
            value={form.ageGroup}
            onChange={(e) => update("ageGroup")(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pe-location" className={labelClass}>
            {f.location[lang]}{" "}
            <span className="font-normal text-muted-foreground/70">({f.optional[lang]})</span>
          </label>
          <input
            id="pe-location"
            type="text"
            value={form.location}
            onChange={(e) => update("location")(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pe-notes" className={labelClass}>
            {f.notes[lang]}{" "}
            <span className="font-normal text-muted-foreground/70">({f.optional[lang]})</span>
          </label>
          <textarea
            id="pe-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => update("notes")(e.target.value)}
            className={fieldClass + " resize-none"}
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
      >
        <CheckCircle2 className="size-5" aria-hidden />
        {dict.privateEvents.submit[lang]}
      </button>
    </form>
  )
}

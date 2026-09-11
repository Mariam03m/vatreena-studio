"use client"

import { Languages } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function LanguageSwitcher({ className }: { className?: string }) {
  const { toggle, dict, lang } = useLanguage()
  return (
    <button
      type="button"
      onClick={toggle}
      className={
        "inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40 " +
        (className ?? "")
      }
      aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      <Languages className="size-4" aria-hidden />
      {dict.common.langSwitch[lang]}
    </button>
  )
}

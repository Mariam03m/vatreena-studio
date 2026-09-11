"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import type { Language } from "./site-config"
import { dictionary, type Localized } from "./content"

type LanguageContextValue = {
  lang: Language
  dir: "rtl" | "ltr"
  setLang: (lang: Language) => void
  toggle: () => void
  /** Read a localized value in the active language. */
  tr: <T>(value: Record<Language, T>) => T
  dict: typeof dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = "vatreena-lang"

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Arabic is the default language for the primary Egyptian audience.
  const [lang, setLangState] = useState<Language>("ar")

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Language | null
    if (stored === "ar" || stored === "en") {
      setLangState(stored)
    }
  }, [])

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang])

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const toggle = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "ar" ? "en" : "ar"
      window.localStorage.setItem(STORAGE_KEY, next)
      return next
    })
  }, [])

  const tr = useCallback(
    <T,>(value: Record<Language, T>): T => value[lang],
    [lang],
  )

  const dir = lang === "ar" ? "rtl" : "ltr"

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang, toggle, tr, dict: dictionary }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}

export type { Localized }

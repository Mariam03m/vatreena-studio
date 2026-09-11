"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  const { lang } = useLanguage()
  const src = lang === "ar" ? "/images/vatreena-logo-ar.png" : "/images/vatreena-logo.png"
  const alt = lang === "ar" ? "شعار Vatreena" : "Vatreena logo"

  return (
    <Image
      src={src || "/placeholder.svg"}
      alt={alt}
      width={300}
      height={340}
      priority
      className={cn("w-auto", className)}
    />
  )
}

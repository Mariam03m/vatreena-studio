import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * The Vatreena mascot illustration. Supports the brand as a decorative accent;
 * it never replaces the wordmark logo.
 */
export function BrandCharacter({
  className,
  alt,
  priority = false,
}: {
  className?: string
  alt: string
  priority?: boolean
}) {
  return (
    <Image
      src="/images/vatreena-character.png"
      alt={alt}
      width={512}
      height={512}
      priority={priority}
      className={cn("h-auto w-full select-none", className)}
    />
  )
}

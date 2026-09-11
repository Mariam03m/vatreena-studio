import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const ctaVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors outline-none focus-visible:ring-4 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        whatsapp: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
        outline: "border border-foreground/20 bg-transparent text-foreground hover:bg-foreground/5",
        soft: "bg-card text-foreground border border-border hover:bg-muted",
      },
      size: {
        md: "h-11 px-5 text-sm",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
)

type CtaLinkProps = React.ComponentProps<"a"> & VariantProps<typeof ctaVariants>

/** Styled anchor used for all CTAs (WhatsApp deep links, in-page anchors). */
export function CtaLink({ className, variant, size, ...props }: CtaLinkProps) {
  return <a className={cn(ctaVariants({ variant, size }), className)} {...props} />
}

export { ctaVariants }

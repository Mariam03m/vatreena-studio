export function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-secondary/15 px-4 py-1.5 text-sm font-semibold tracking-wide text-secondary">
      <span aria-hidden className="size-1.5 rounded-full bg-brand-green" />
      {children}
    </span>
  )
}

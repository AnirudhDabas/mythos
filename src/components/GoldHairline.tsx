type Props = {
  className?: string
}

/** A single precious rule, like the edge of a museum vitrine. */
export function GoldHairline({ className = '' }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent ${className}`}
    />
  )
}

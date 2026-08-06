type Props = {
  eyebrow: string
  module?: string
  tone?: 'dark' | 'light'
}

/** Carved-inscription style section eyebrow: "MOD. 01" plus a name. */
export function SectionLabel({ eyebrow, module, tone = 'light' }: Props) {
  const color = tone === 'dark' ? 'text-gold-bright' : 'text-oxblood'
  return (
    <div className="flex items-center gap-3">
      {module && (
        <span className={`label-carved ${color} opacity-80`}>{module}</span>
      )}
      {module && <span className="h-3 w-px bg-current opacity-30" aria-hidden="true" />}
      <span className={`label-carved ${color}`}>{eyebrow}</span>
    </div>
  )
}

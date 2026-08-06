import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { labours, apotheosisParagraph } from '../content/heroes'

export function HeraclesLabours() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="mx-auto mt-28 max-w-5xl">
      <div className="text-center">
        <SectionLabel eyebrow="Signature sequence" />
        <h3 className="mt-4 font-display text-4xl xs:text-5xl">The Twelve Labours of Heracles</h3>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-aegean/70">
          Twelve impossible tasks, handed to him as punishment for a crime the goddess Hera drove
          him to commit in a fit of madness. Click through them in order.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-3 xs:grid-cols-4 sm:grid-cols-6">
        {labours.map((l) => (
          <button
            key={l.n}
            type="button"
            data-cursor-hover
            onClick={() => setOpen(l.n === open ? null : l.n)}
            aria-pressed={open === l.n}
            className={`flex aspect-square flex-col items-center justify-center gap-1 border p-2 text-center transition-colors ${
              open === l.n ? 'border-oxblood bg-oxblood/10' : 'border-aegean/15 hover:border-oxblood/50'
            }`}
          >
            <span className="label-carved text-oxblood/70">{l.n}</span>
            <span className="text-[0.65rem] leading-tight text-aegean/70">{l.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 min-h-[6rem]">
        {open !== null && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl border-l-2 border-oxblood pl-6 text-left"
          >
            <p className="font-display text-2xl">{labours[open - 1].name}</p>
            <p className="mt-2 text-base leading-relaxed text-aegean/75">{labours[open - 1].body}</p>
          </motion.div>
        )}
      </div>

      <div className="mx-auto mt-16 max-w-2xl border-t border-oxblood/20 pt-10 text-center">
        <span className="label-carved text-sage">The apotheosis</span>
        <p className="mt-4 text-base leading-relaxed text-aegean/70">{apotheosisParagraph}</p>
      </div>
    </div>
  )
}

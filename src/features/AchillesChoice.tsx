import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { choiceOptions, revealQuiet, revealBlazing } from '../content/achilles'

export function AchillesChoice() {
  const [picked, setPicked] = useState<'quiet' | 'blazing' | null>(null)

  const reveal = picked === 'quiet' ? revealQuiet : picked === 'blazing' ? revealBlazing : null

  return (
    <section id="achilles-choice" className="bg-ink px-6 py-28 text-bone xs:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <SectionLabel eyebrow="Signature interactive" tone="dark" />
        <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">The Achilles Choice</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/60">
          His mother laid out both fates before he ever set foot on a ship to Troy. Now you pick.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
        {choiceOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            data-cursor-hover
            onClick={() => setPicked(opt.id)}
            aria-pressed={picked === opt.id}
            className={`border p-6 text-left transition-all duration-500 ${
              picked === opt.id
                ? 'border-gold bg-gold/10 shadow-[0_0_24px_2px_rgba(201,165,78,0.25)]'
                : 'border-bone/15 hover:border-bone/40'
            }`}
          >
            <h3 className="font-display text-2xl">{opt.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/65">{opt.body}</p>
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 min-h-[8rem] max-w-2xl">
        <AnimatePresence mode="wait">
          {reveal ? (
            <motion.div
              key={picked}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="border-l-2 border-gold pl-6 text-left"
            >
              <p className="label-carved text-gold-bright">What actually happened</p>
              <p className="mt-3 text-base leading-relaxed text-bone/80">{reveal}</p>
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-sm text-bone/30"
            >
              Pick one. There is no wrong answer, only his answer.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

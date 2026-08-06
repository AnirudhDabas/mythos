import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Olympian } from '../content/olympians'

export function OlympianCard({ god }: { god: Olympian }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      layout
      className="group relative overflow-hidden border border-bone/15 bg-aegean p-6 transition-colors hover:border-gold/50"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      <button
        type="button"
        data-cursor-hover
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="relative w-full text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-3xl text-bone">{god.name}</h3>
            <p className="label-carved mt-1 text-gold/70">{god.roman}</p>
          </div>
          <span className="label-carved text-bone/40">{open ? 'Close' : 'Read'}</span>
        </div>
        <p className="mt-3 text-sm text-bone/60">{god.epithet}</p>
        <p className="mt-3 text-xs text-sage">{god.domain}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {god.symbols.map((s) => (
            <span key={s} className="label-carved rounded-full border border-bone/15 px-2 py-1 text-[0.6rem] text-bone/50">
              {s}
            </span>
          ))}
        </div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-5 space-y-3 border-t border-bone/10 pt-5 text-sm leading-relaxed text-bone/75"
        >
          {god.myth.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}

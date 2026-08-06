import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { zeus, olympians } from '../content/olympians'
import { generations } from '../content/theogony'
import { lenses } from '../content/prologue'

const flashcardDeck = [zeus, ...olympians]

type Tab = 'flashcards' | 'succession' | 'theorists'

const tabs: { id: Tab; label: string }[] = [
  { id: 'flashcards', label: 'Olympian flashcards' },
  { id: 'succession', label: 'Succession recap' },
  { id: 'theorists', label: 'Theorists cheat sheet' },
]

function Flashcards() {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const god = flashcardDeck[index]

  const go = (dir: 1 | -1) => {
    setFlipped(false)
    setIndex((i) => (i + dir + flashcardDeck.length) % flashcardDeck.length)
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="label-carved mb-6 text-bone/40">
        {index + 1} / {flashcardDeck.length}
      </p>
      <button
        type="button"
        data-cursor-hover
        onClick={() => setFlipped((f) => !f)}
        aria-label="Flip card"
        className="relative mx-auto flex h-72 w-full max-w-md flex-col items-center justify-center border border-gold/30 bg-aegean-light/30 px-8 text-center"
      >
        {!flipped ? (
          <div>
            <h3 className="font-display text-5xl">{god.name}</h3>
            <p className="label-carved mt-3 text-gold/70">{god.roman}</p>
            <p className="mt-6 text-xs text-bone/40">Tap to flip</p>
          </div>
        ) : (
          <div>
            <p className="label-carved text-sage">{god.domain}</p>
            <p className="mt-3 text-sm text-bone/70">{god.symbols.join(' · ')}</p>
            <p className="mt-5 text-sm leading-relaxed text-bone/70">{god.myth[0]}</p>
          </div>
        )}
      </button>
      <div className="mt-6 flex justify-center gap-4">
        <button type="button" data-cursor-hover onClick={() => go(-1)} className="label-carved text-bone/60 hover:text-gold-bright">
          Previous
        </button>
        <button type="button" data-cursor-hover onClick={() => go(1)} className="label-carved text-bone/60 hover:text-gold-bright">
          Next
        </button>
      </div>
    </div>
  )
}

function SuccessionRecap() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {generations.map((g, i) => (
        <div key={g.id} className="flex gap-4 border-b border-bone/10 pb-4">
          <span className="label-carved w-6 shrink-0 text-gold/60">{i + 1}</span>
          <div>
            <p className="font-display text-xl">{g.title}</p>
            <p className="mt-1 text-sm text-bone/60">{g.pullQuote}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function TheoristsCheatSheet() {
  return (
    <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
      {lenses.map((l) => (
        <div key={l.name} className="border border-bone/10 p-4">
          <p className="font-display text-lg">{l.name}</p>
          <p className="label-carved mt-1 text-gold/60">{l.thinkers}</p>
        </div>
      ))}
    </div>
  )
}

export function StudyMode({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('flashcards')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[90] overflow-y-auto bg-ink text-bone"
      role="dialog"
      aria-modal="true"
      aria-label="Study mode"
    >
      <div className="mx-auto max-w-5xl px-6 py-16 xs:px-10">
        <div className="flex items-center justify-between">
          <span className="label-carved text-gold-bright">Study mode</span>
          <button type="button" data-cursor-hover onClick={onClose} className="label-carved text-bone/60 hover:text-bone">
            Close
          </button>
        </div>

        <h2 className="mt-6 font-display text-4xl xs:text-5xl">Everything you actually need before the exam.</h2>

        <div className="mt-10 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              data-cursor-hover
              onClick={() => setTab(t.id)}
              aria-pressed={tab === t.id}
              className={`label-carved rounded-full border px-4 py-2 transition-colors ${
                tab === t.id ? 'border-gold bg-gold/15 text-bone' : 'border-bone/20 text-bone/50 hover:text-bone'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              {tab === 'flashcards' && <Flashcards />}
              {tab === 'succession' && <SuccessionRecap />}
              {tab === 'theorists' && <TheoristsCheatSheet />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

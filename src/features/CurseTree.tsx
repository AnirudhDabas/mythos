import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { lineages } from '../content/curseTree'
import { SectionLabel } from '../components/SectionLabel'

export function CurseTree() {
  const [lineageId, setLineageId] = useState(lineages[0].id)
  const [revealedIndex, setRevealedIndex] = useState(-1)

  const lineage = lineages.find((l) => l.id === lineageId) ?? lineages[0]
  const active = revealedIndex >= 0 ? lineage.nodes[revealedIndex] : null

  const selectLineage = (id: string) => {
    setLineageId(id)
    setRevealedIndex(-1)
  }

  return (
    <section id="curse-tree" className="bg-ink px-6 py-28 text-bone xs:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <SectionLabel eyebrow="Signature interactive" tone="dark" />
        <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">The Curse Tree</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/60">
          Two families, generations of horror, one act at a time. Click down the line and watch
          the curse travel.
        </p>

        <div className="mt-8 flex justify-center gap-2">
          {lineages.map((l) => (
            <button
              key={l.id}
              type="button"
              data-cursor-hover
              onClick={() => selectLineage(l.id)}
              aria-pressed={l.id === lineageId}
              className={`label-carved rounded-full border px-4 py-2 transition-colors ${
                l.id === lineageId
                  ? 'border-oxblood bg-oxblood/20 text-bone'
                  : 'border-bone/20 text-bone/50 hover:text-bone'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-5xl">
        <div className="relative flex items-start justify-start gap-x-1 overflow-x-auto px-2 pb-4 xs:justify-center xs:gap-x-2">
          {lineage.nodes.map((node, i) => {
            const lit = i <= revealedIndex
            return (
              <div key={node.id} className="flex shrink-0 items-center">
                <div className="flex w-20 shrink-0 flex-col items-center xs:w-24">
                  <button
                    type="button"
                    data-cursor-hover
                    onClick={() => setRevealedIndex(i === revealedIndex ? -1 : i)}
                    aria-pressed={i === revealedIndex}
                    className={`flex h-16 w-16 flex-col items-center justify-center rounded-full border text-center transition-all duration-500 xs:h-20 xs:w-20 ${
                      lit
                        ? 'border-oxblood bg-oxblood/25 shadow-[0_0_20px_2px_rgba(158,59,46,0.4)]'
                        : 'border-bone/20 bg-transparent'
                    }`}
                  >
                    <span className="label-carved text-[0.55rem] text-bone/70">{i + 1}</span>
                  </button>
                  <p className={`label-carved mt-3 max-w-[6.5rem] text-center ${lit ? 'text-bone' : 'text-bone/40'}`}>
                    {node.name}
                  </p>
                </div>
                {i < lineage.nodes.length - 1 && (
                  <div
                    aria-hidden="true"
                    className={`mx-1 h-px w-8 shrink-0 transition-colors duration-500 xs:w-14 ${
                      i < revealedIndex ? 'bg-oxblood' : 'bg-bone/15'
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-14 min-h-[9rem]">
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-xl border-l-2 border-oxblood pl-6 text-left"
              >
                <p className="label-carved text-oxblood">{active.act}</p>
                <p className="mt-3 text-base leading-relaxed text-bone/75">{active.detail}</p>
              </motion.div>
            )}
            {!active && (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-w-xl text-center text-sm text-bone/30"
              >
                Click a name above to see what they did, and what it cost the next generation.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

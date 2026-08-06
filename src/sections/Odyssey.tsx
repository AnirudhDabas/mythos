import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import { ScrollReveal } from '../components/ScrollReveal'
import { introParagraph, stops, closingParagraph } from '../content/odyssey'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

export function Odyssey() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = stops[activeIndex]

  return (
    <section id="odyssey" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <SectionLabel module="Mod. 10" eyebrow="Nostoi, the returns" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">The Odyssey</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-aegean/70">{introParagraph}</p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.1}>
        <div className="mx-auto mt-16 max-w-5xl">
          <p className="label-carved mb-6 text-center text-oxblood/70">The route, stop by stop</p>

          <div className="flex items-start gap-1 overflow-x-auto px-2 pb-4 xs:justify-center xs:gap-2">
            {stops.map((stop, i) => (
              <div key={stop.id} className="flex shrink-0 items-center">
                <button
                  type="button"
                  data-cursor-hover
                  onClick={() => setActiveIndex(i)}
                  aria-pressed={i === activeIndex}
                  className={`flex w-20 shrink-0 flex-col items-center gap-2 border-b-2 pb-3 text-center transition-colors xs:w-24 ${
                    i === activeIndex ? 'border-oxblood' : 'border-transparent hover:border-aegean/20'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs transition-colors ${
                      i === activeIndex
                        ? 'border-oxblood bg-oxblood text-bone'
                        : 'border-aegean/25 text-aegean/50'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`label-carved ${i === activeIndex ? 'text-aegean' : 'text-aegean/40'}`}>
                    {stop.name}
                  </span>
                </button>
                {i < stops.length - 1 && (
                  <div aria-hidden="true" className="mx-1 h-px w-6 shrink-0 bg-aegean/15 xs:w-10" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 min-h-[10rem] border-t border-oxblood/20 pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl text-left"
              >
                <h3 className="font-display text-3xl">{active.name}</h3>
                <p className="mt-4 text-base leading-relaxed text-aegean/75">{active.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <ArtworkFrame art={artworks.odysseusSirens} className="mx-auto mt-20 max-w-lg" />
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <p className="mx-auto mt-16 max-w-2xl border-l-2 border-oxblood pl-6 text-center font-display text-xl leading-relaxed text-oxblood xs:text-2xl">
          {closingParagraph}
        </p>
      </ScrollReveal>
    </section>
  )
}

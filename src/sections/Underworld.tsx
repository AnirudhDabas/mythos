import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import {
  intro,
  geography,
  orpheusParagraphs,
  nekyiaParagraphs,
  platoParagraph,
  virgilParagraph,
} from '../content/underworld'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

export function Underworld() {
  return (
    <section id="underworld" className="relative bg-ink px-6 py-28 text-bone xs:px-10 md:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(158,59,46,0.35), transparent 55%)',
        }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <SectionLabel module="Mod. 07" eyebrow="The Underworld" tone="dark" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            Everyone goes eventually.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/60">{intro}</p>
        </ScrollReveal>
      </div>

      <ScrollRevealGroup className="relative mx-auto mt-20 grid max-w-5xl gap-x-10 gap-y-12 sm:grid-cols-2" stagger={0.08}>
        {geography.map((g) => (
          <RevealItem key={g.name} className="border-t border-oxblood/40 pt-4">
            <h3 className="font-display text-2xl text-bone">{g.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/60">{g.body}</p>
          </RevealItem>
        ))}
      </ScrollRevealGroup>

      <ScrollReveal>
        <ArtworkFrame art={artworks.rapeOfProserpine} className="relative mx-auto mt-28 max-w-lg" />
      </ScrollReveal>

      <div className="relative mx-auto mt-28 max-w-3xl">
        <ScrollReveal>
          <SectionLabel eyebrow="The turn" tone="dark" />
          <h3 className="mt-4 font-display text-4xl xs:text-5xl">Orpheus and Eurydice</h3>
        </ScrollReveal>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-bone/75">
          {orpheusParagraphs.map((p, i) => (
            <ScrollReveal key={i} delay={0.05 * i}>
              <p className={i === 0 ? 'drop-cap' : undefined}>{p}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ScrollReveal>
        <GoldHairline className="relative mx-auto my-24 max-w-3xl opacity-20" />
      </ScrollReveal>

      <div className="relative mx-auto max-w-3xl">
        <ScrollReveal>
          <SectionLabel eyebrow="Odyssey Book 11" tone="dark" />
          <h3 className="mt-4 font-display text-4xl xs:text-5xl">The Nekyia</h3>
        </ScrollReveal>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-bone/75">
          {nekyiaParagraphs.map((p, i) => (
            <ScrollReveal key={i} delay={0.05 * i}>
              <p>{p}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-24 grid max-w-5xl gap-10 border-t border-bone/10 pt-16 sm:grid-cols-2">
        <ScrollReveal>
          <span className="label-carved text-sage">Plato, the Republic</span>
          <h4 className="mt-3 font-display text-2xl">The Myth of Er</h4>
          <p className="mt-4 text-sm leading-relaxed text-bone/60">{platoParagraph}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <span className="label-carved text-sage">Virgil, Aeneid VI</span>
          <h4 className="mt-3 font-display text-2xl">Aeneas descends</h4>
          <p className="mt-4 text-sm leading-relaxed text-bone/60">{virgilParagraph}</p>
        </ScrollReveal>
      </div>
    </section>
  )
}

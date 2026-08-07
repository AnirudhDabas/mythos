import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import { openingParagraphs, categories, survivalParagraph, lenses } from '../content/prologue'

export function Prologue() {
  return (
    <section id="prologue" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <SectionLabel module="Mod. 01" eyebrow="What is myth?" />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            Somebody wrote this down twenty seven hundred years ago.
          </h2>
        </ScrollReveal>

        <div className="mt-10 space-y-6 font-body text-lg leading-relaxed text-aegean/85 md:text-xl">
          {openingParagraphs.map((p, i) => (
            <ScrollReveal key={i} delay={0.05 * i}>
              <p className={i === 0 ? 'drop-cap' : undefined}>{p}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <GoldHairline className="my-16" />
        </ScrollReveal>

        <ScrollRevealGroup className="grid gap-8 sm:grid-cols-3">
          {categories.map((c) => (
            <RevealItem key={c.name} className="border-t border-oxblood/30 pt-5">
              <h3 className="font-display text-2xl text-oxblood">{c.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-aegean/75">{c.definition}</p>
              <p className="mt-3 label-carved text-aegean/40">{c.example}</p>
            </RevealItem>
          ))}
        </ScrollRevealGroup>

        <ScrollReveal delay={0.1}>
          <p className="mt-16 font-body text-lg leading-relaxed text-aegean/85 md:text-xl">
            {survivalParagraph}
          </p>
        </ScrollReveal>
      </div>

      <div className="mx-auto mt-28 max-w-5xl">
        <ScrollReveal>
          <SectionLabel eyebrow="Seven ways to read a myth" />
          <h3 className="mt-4 font-display text-3xl xs:text-4xl">The Lenses</h3>
        </ScrollReveal>

        <ScrollRevealGroup className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2" stagger={0.08}>
          {lenses.map((lens) => (
            <RevealItem key={lens.name}>
              <div className="flex items-baseline justify-between gap-4 border-b border-aegean/15 pb-3">
                <h4 className="font-display text-2xl">{lens.name}</h4>
                <span className="label-carved shrink-0 text-oxblood/70">{lens.thinkers}</span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-aegean/75">{lens.body}</p>
            </RevealItem>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}

import { SectionLabel } from '../components/SectionLabel'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import { sources } from '../content/sources'

export function Sources() {
  return (
    <section id="sources" className="bg-aegean px-6 py-28 text-bone xs:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <SectionLabel eyebrow="The coda" tone="dark" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">Sources and Authors</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/60">
            None of this survives on its own. Real people wrote it down, argued with each other
            across centuries, and decided what got kept.
          </p>
        </ScrollReveal>
      </div>

      <ScrollRevealGroup className="mx-auto mt-16 grid max-w-5xl gap-x-10 gap-y-12 sm:grid-cols-2" stagger={0.06}>
        {sources.map((s) => (
          <RevealItem key={s.name} className="border-t border-bone/15 pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl">{s.name}</h3>
            </div>
            <p className="label-carved mt-1 text-gold/70">{s.tag}</p>
            <p className="mt-3 text-sm leading-relaxed text-bone/65">{s.body}</p>
          </RevealItem>
        ))}
      </ScrollRevealGroup>
    </section>
  )
}

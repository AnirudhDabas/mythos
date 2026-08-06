import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import { ages, prometheusParagraphs, pandoraParagraphs, throughLine } from '../content/creation'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

export function Creation() {
  return (
    <section id="creation" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <SectionLabel module="Mod. 02b" eyebrow="The creation of humankind" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            Five ages, and it only gets worse.
          </h2>
        </ScrollReveal>

        <ScrollRevealGroup className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5" stagger={0.08}>
          {ages.map((age) => (
            <RevealItem key={age.name} className="border-t border-oxblood/30 pt-4">
              <span className="label-carved text-oxblood/60">{age.metal}</span>
              <h3 className="mt-2 font-display text-2xl">{age.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-aegean/70">{age.body}</p>
            </RevealItem>
          ))}
        </ScrollRevealGroup>
      </div>

      <div className="mx-auto mt-28 grid max-w-5xl gap-10 lg:grid-cols-[3fr_2fr] lg:items-start">
        <div>
          <ScrollReveal>
            <SectionLabel eyebrow="The thief" />
            <h3 className="mt-4 font-display text-4xl xs:text-5xl">Prometheus</h3>
          </ScrollReveal>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-aegean/85">
            {prometheusParagraphs.map((p, i) => (
              <ScrollReveal key={i} delay={0.05 * i}>
                <p>{p}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <ScrollReveal delay={0.1}>
          <ArtworkFrame art={artworks.prometheusBound} />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <GoldHairline className="mx-auto my-24 max-w-3xl opacity-40" />
      </ScrollReveal>

      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <SectionLabel eyebrow="The jar" />
          <h3 className="mt-4 font-display text-4xl xs:text-5xl">Pandora</h3>
        </ScrollReveal>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-aegean/85">
          {pandoraParagraphs.map((p, i) => (
            <ScrollReveal key={i} delay={0.05 * i}>
              <p>{p}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <p className="mt-12 border-l-2 border-oxblood pl-6 font-display text-xl leading-relaxed text-oxblood xs:text-2xl">
            {throughLine}
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

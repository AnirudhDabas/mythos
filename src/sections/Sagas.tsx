import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal } from '../components/ScrollReveal'
import { thebesParagraphs, atreusParagraphs, sagasIntro } from '../content/sagas'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

export function Sagas() {
  return (
    <section id="sagas" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <SectionLabel module="Mod. 08" eyebrow="The Sagas" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            Two cursed families, generations deep.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-aegean/70">{sagasIntro}</p>
        </ScrollReveal>
      </div>

      <div className="mx-auto mt-24 max-w-3xl">
        <ScrollReveal>
          <SectionLabel eyebrow="The Theban saga" />
          <h3 className="mt-4 font-display text-4xl xs:text-5xl">The House of Cadmus</h3>
        </ScrollReveal>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-aegean/85">
          {thebesParagraphs.map((p, i) => (
            <ScrollReveal key={i} delay={0.04 * i}>
              <p>{p}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ScrollReveal>
        <GoldHairline className="mx-auto my-24 max-w-3xl opacity-40" />
      </ScrollReveal>

      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[3fr_2fr] lg:items-start">
        <div>
          <ScrollReveal>
            <SectionLabel eyebrow="The Mycenaean saga" />
            <h3 className="mt-4 font-display text-4xl xs:text-5xl">The House of Atreus</h3>
          </ScrollReveal>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-aegean/85">
            {atreusParagraphs.map((p, i) => (
              <ScrollReveal key={i} delay={0.04 * i}>
                <p>{p}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <ScrollReveal delay={0.1}>
          <ArtworkFrame art={artworks.clytemnestra} />
        </ScrollReveal>
      </div>
    </section>
  )
}

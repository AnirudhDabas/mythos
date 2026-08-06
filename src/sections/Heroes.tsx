import { SectionLabel } from '../components/SectionLabel'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import { HeraclesLabours } from '../features/HeraclesLabours'
import { heroes, heroesIntro } from '../content/heroes'
import { artworks, type Artwork } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

const heroArt: Record<string, Artwork> = {
  perseus: artworks.medusa,
  theseus: artworks.bacchusAriadne,
}

export function Heroes() {
  return (
    <section id="heroes" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <SectionLabel module="Mod. 11–12" eyebrow="The heroes" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            Nobody who deserves a statue is simple.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-aegean/70">{heroesIntro}</p>
        </ScrollReveal>
      </div>

      <ScrollRevealGroup className="mx-auto mt-20 max-w-5xl space-y-20" stagger={0.1}>
        {heroes.map((hero) => (
          <RevealItem key={hero.id} className="border-t border-oxblood/25 pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-4xl">{hero.name}</h3>
              <span className="label-carved text-oxblood/70">{hero.tag}</span>
            </div>
            <div className={`mt-6 grid gap-8 ${heroArt[hero.id] ? 'lg:grid-cols-[3fr_2fr] lg:items-start' : ''}`}>
              <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-aegean/85">
                {hero.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {heroArt[hero.id] && <ArtworkFrame art={heroArt[hero.id]} />}
            </div>
          </RevealItem>
        ))}
      </ScrollRevealGroup>

      <HeraclesLabours />
    </section>
  )
}

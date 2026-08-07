import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import {
  judgmentParagraphs,
  wrathParagraphs,
  patroclusParagraphs,
  hectorParagraphs,
  priamParagraphs,
  endgameParagraphs,
  homerNote,
  characters,
} from '../content/trojanWar'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

function Block({
  eyebrow,
  title,
  paragraphs,
  dropCap,
}: {
  eyebrow: string
  title: string
  paragraphs: string[]
  dropCap?: boolean
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <ScrollReveal>
        <SectionLabel eyebrow={eyebrow} />
        <h3 className="mt-4 font-display text-4xl xs:text-5xl">{title}</h3>
      </ScrollReveal>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-aegean/85">
        {paragraphs.map((p, i) => (
          <ScrollReveal key={i} delay={0.04 * i}>
            <p className={dropCap && i === 0 ? 'drop-cap' : undefined}>{p}</p>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

export function TrojanWar() {
  return (
    <section id="trojan" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <SectionLabel module="Mod. 09" eyebrow="The Iliad" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            One furious man, and everyone who dies while he waits.
          </h2>
        </ScrollReveal>
      </div>

      <div className="mt-20 space-y-24">
        <Block eyebrow="The bribe" title="The Judgment of Paris" paragraphs={judgmentParagraphs} />
        <GoldHairline className="mx-auto max-w-3xl opacity-40" />
        <Block eyebrow="Book 1" title="The wrath of Achilles" paragraphs={wrathParagraphs} dropCap />
        <Block eyebrow="The hinge" title="Patroclus" paragraphs={patroclusParagraphs} />
        <Block eyebrow="The defender" title="Hector" paragraphs={hectorParagraphs} />
        <GoldHairline className="mx-auto max-w-3xl opacity-40" />
        <Block eyebrow="Book 24" title="Priam" paragraphs={priamParagraphs} />
        <Block eyebrow="After the poem ends" title="The Horse, and the heel" paragraphs={endgameParagraphs} />
      </div>

      <div className="mx-auto mt-24 max-w-2xl border-t border-oxblood/20 pt-12 text-center">
        <ScrollReveal>
          <span className="label-carved text-sage">On the poem itself</span>
          <p className="mt-4 text-sm leading-relaxed text-aegean/60">{homerNote}</p>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <ArtworkFrame art={artworks.achillesAjaxDice} className="mx-auto mt-24 max-w-xl" />
      </ScrollReveal>

      <div className="mx-auto mt-24 max-w-5xl">
        <ScrollReveal>
          <SectionLabel eyebrow="The roster" />
          <h3 className="mt-4 font-display text-3xl xs:text-4xl">Principal characters</h3>
        </ScrollReveal>
        <ScrollRevealGroup className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
          {characters.map((c) => (
            <RevealItem key={c.name} className="border-t border-oxblood/30 pt-4">
              <h4 className="font-display text-xl">{c.name}</h4>
              <p className="label-carved mt-1 text-oxblood/70">{c.tag}</p>
              <p className="mt-3 text-sm leading-relaxed text-aegean/70">{c.blurb}</p>
            </RevealItem>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}

import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal, ScrollRevealGroup, RevealItem } from '../components/ScrollReveal'
import { OlympianCard } from '../components/OlympianCard'
import { zeus, olympians, hadesNote, seatNote } from '../content/olympians'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'

export function Olympians() {
  return (
    <section id="olympians" className="bg-bone px-6 py-28 text-aegean xs:px-10 md:py-36">
      <div className="mx-auto max-w-4xl text-center">
        <ScrollReveal>
          <SectionLabel module="Mod. 02c–06" eyebrow="The gallery" />
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            The Twelve Olympians
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-aegean/70">{seatNote}</p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.1}>
        <div className="relative mx-auto mt-20 max-w-4xl overflow-hidden border border-gold/30 bg-aegean px-8 py-16 text-center text-bone xs:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(201,165,78,0.25), transparent 60%)',
            }}
          />
          <span className="label-carved relative text-gold-bright">The throne</span>
          <h3 className="relative mt-4 font-display text-6xl xs:text-7xl md:text-8xl">{zeus.name}</h3>
          <p className="relative mt-2 label-carved text-bone/50">
            {zeus.roman} &middot; {zeus.epithet}
          </p>

          <div className="relative mx-auto mt-10 grid max-w-3xl gap-10 text-left md:grid-cols-[1fr_1.4fr] md:items-center">
            <ArtworkFrame art={artworks.zeusOtricoli} className="mx-auto w-full max-w-[14rem] md:max-w-none" />
            <div className="space-y-4 text-base leading-relaxed text-bone/80 xs:text-lg">
              {zeus.myth.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="relative mt-8 flex flex-wrap justify-center gap-2">
            {zeus.symbols.map((s) => (
              <span key={s} className="label-carved rounded-full border border-gold/30 px-3 py-1 text-gold-bright/80">
                {s}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollRevealGroup className="mx-auto mt-16 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {olympians.map((god) => (
          <RevealItem key={god.id}>
            <OlympianCard god={god} />
          </RevealItem>
        ))}
      </ScrollRevealGroup>

      <ScrollRevealGroup className="mx-auto mt-24 grid max-w-5xl gap-10 sm:grid-cols-2" stagger={0.1}>
        <RevealItem>
          <ArtworkFrame art={artworks.apolloDaphne} />
        </RevealItem>
        <RevealItem>
          <ArtworkFrame art={artworks.birthOfVenus} />
        </RevealItem>
      </ScrollRevealGroup>

      <ScrollReveal delay={0.1}>
        <div className="mx-auto mt-20 max-w-2xl text-center">
          <GoldHairline className="mb-8 opacity-30" />
          <p className="text-sm leading-relaxed text-aegean/60">{hadesNote}</p>
        </div>
      </ScrollReveal>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { SectionLabel } from '../components/SectionLabel'
import { GoldHairline } from '../components/GoldHairline'
import { ScrollReveal } from '../components/ScrollReveal'
import { generations, themeParagraph, musesNote, nearEastParagraph } from '../content/theogony'
import { artworks } from '../content/artwork'
import { ArtworkFrame } from '../components/ArtworkFrame'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Theogony() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return

    if (reduced) {
      gsap.set(lineRef.current, { scaleY: 1 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        },
      )

      containerRef.current?.querySelectorAll<HTMLElement>('[data-moment]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scaleX: 0.3 },
          {
            opacity: 1,
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })

      ScrollTrigger.refresh()
    }, containerRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="theogony" className="relative overflow-hidden bg-aegean px-6 py-28 text-bone xs:px-10 md:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <SectionLabel module="Mod. 02a" eyebrow="Hesiod's Theogony" tone="dark" />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">
            Every generation overthrows the one before it.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/70">{themeParagraph}</p>
        </ScrollReveal>
      </div>

      <div ref={containerRef} className="relative mx-auto mt-28 max-w-4xl">
        <div
          className="absolute top-0 bottom-0 left-6 w-px bg-bone/10 md:left-1/2 md:-translate-x-1/2"
          aria-hidden="true"
        />
        <div
          ref={lineRef}
          className="absolute top-0 bottom-0 left-6 w-px origin-top bg-gradient-to-b from-gold via-gold-bright to-gold md:left-1/2 md:-translate-x-1/2"
          style={{ transform: 'scaleY(0)' }}
          aria-hidden="true"
        />

        <div className="space-y-20 md:space-y-32">
          {generations.map((gen, i) => (
            <div key={gen.id} className="relative grid items-start gap-6 pl-16 md:grid-cols-2 md:gap-8 md:pl-0">
              <div
                className="absolute top-2 left-6 h-3 w-3 -translate-x-1/2 rounded-full bg-gold-bright shadow-[0_0_16px_4px_rgba(224,194,122,0.5)] md:left-1/2"
                aria-hidden="true"
              />
              <div className={i % 2 === 0 ? 'md:col-start-1 md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16'}>
                <ScrollReveal>
                  <span className="label-carved text-gold-bright/70">{gen.eyebrow}</span>
                  <h3 className="mt-3 font-display text-4xl xs:text-5xl">{gen.title}</h3>
                  {gen.moment && (
                    <div
                      data-moment
                      className={`mt-4 h-px w-full bg-oxblood opacity-0 ${i % 2 === 0 ? 'md:ml-auto' : ''}`}
                    />
                  )}
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-bone/75">
                    {gen.body.map((p, pi) => (
                      <p key={pi} className={i === 0 && pi === 0 ? 'drop-cap' : undefined}>
                        {p}
                      </p>
                    ))}
                  </div>
                  <p className="pull-quote mt-8 text-2xl leading-snug text-gold-bright/85 italic xs:text-3xl">
                    {gen.pullQuote}
                  </p>
                </ScrollReveal>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ScrollReveal>
        <ArtworkFrame art={artworks.saturnDevouringSon} className="mx-auto mt-28 max-w-md" />
      </ScrollReveal>

      <div className="mx-auto mt-28 max-w-2xl border-t border-bone/10 pt-16 text-center">
        <ScrollReveal>
          <p className="text-base leading-relaxed text-bone/60">{musesNote}</p>
        </ScrollReveal>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <ScrollReveal>
          <GoldHairline className="mb-10 opacity-30" />
          <span className="label-carved text-sage">Near-Eastern parallels</span>
          <p className="mt-4 text-base leading-relaxed text-bone/70">{nearEastParagraph}</p>
        </ScrollReveal>
      </div>
    </section>
  )
}

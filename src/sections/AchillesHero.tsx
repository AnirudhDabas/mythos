import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { heroLine, heroParagraph } from '../content/achilles'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function AchillesHero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (reduced) return

      gsap.fromTo(
        nameRef.current,
        { opacity: 0, scale: 1.12, letterSpacing: '0.05em' },
        {
          opacity: 1,
          scale: 1,
          letterSpacing: '0em',
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.to(glowRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(glowRef.current, {
        opacity: 0.85,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div
      ref={sectionRef}
      className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-ink via-[#150a08] to-ink px-6 py-32 text-center text-bone"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(158,59,46,0.55), transparent 65%)',
        }}
      />

      <span className="label-carved relative text-oxblood/80">Mod. 09 &middot; the standout</span>
      <h2
        ref={nameRef}
        className="relative mt-6 font-display text-[clamp(4rem,16vw,11rem)] leading-[0.85] tracking-tight"
      >
        Achilles
      </h2>
      <p className="relative mt-8 max-w-xl font-display text-2xl text-bone/85 xs:text-3xl">{heroLine}</p>
      <p className="relative mx-auto mt-6 max-w-2xl text-base leading-relaxed text-bone/60">{heroParagraph}</p>
    </div>
  )
}

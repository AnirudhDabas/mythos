import { motion } from 'framer-motion'

export function Masthead() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-aegean px-6 text-center text-bone"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 20% 30%, #C9A54E 100%, transparent), radial-gradient(1px 1px at 70% 60%, #C9A54E 100%, transparent), radial-gradient(1.5px 1.5px at 40% 80%, #C9A54E 100%, transparent), radial-gradient(1px 1px at 85% 20%, #C9A54E 100%, transparent), radial-gradient(1.5px 1.5px at 60% 15%, #C9A54E 100%, transparent), radial-gradient(1px 1px at 10% 65%, #C9A54E 100%, transparent)',
          backgroundSize: '100% 100%',
        }}
      />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="label-carved mb-6 text-gold-bright"
      >
        A digital exhibition
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(3.5rem,14vw,9rem)] leading-[0.9] tracking-tight"
      >
        Mythos
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 max-w-xl text-balance font-body text-lg text-bone/70 xs:text-xl"
      >
        Somebody wrote these stories down twenty seven hundred years ago.
        They still slap. Twelve modules, every god, every hero, every
        terrible decision, told like it's happening right now.
      </motion.p>

      <motion.a
        href="#prologue"
        data-cursor-hover
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('#prologue')?.scrollIntoView({ behavior: 'smooth' })
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="label-carved gold-underline mt-16 text-sage"
      >
        Begin the descent
      </motion.a>
    </section>
  )
}

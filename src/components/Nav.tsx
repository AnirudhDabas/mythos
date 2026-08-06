import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const MODULES = [
  { n: '01', label: 'Prologue', href: '#prologue' },
  { n: '02', label: 'Theogony', href: '#theogony' },
  { n: '03', label: 'Creation', href: '#creation' },
  { n: '04', label: 'The Olympians', href: '#olympians' },
  { n: '05', label: 'Underworld', href: '#underworld' },
  { n: '06', label: 'The Sagas', href: '#sagas' },
  { n: '07', label: 'Trojan War', href: '#trojan' },
  { n: '08', label: 'The Odyssey', href: '#odyssey' },
  { n: '09', label: 'Heroes', href: '#heroes' },
  { n: '10', label: 'Sources', href: '#sources' },
]

const EXTRAS = [
  { label: 'The Beef Web', href: '#beef-web' },
  { label: 'Study Mode', href: '#study-mode' },
]

export function Nav({ onOpenStudy }: { onOpenStudy: () => void }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (href: string, isStudy?: boolean) => {
    setOpen(false)
    if (isStudy) {
      onOpenStudy()
      return
    }
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 mix-blend-difference xs:px-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go('#top')
          }}
          className="label-carved text-bone"
        >
          Mythos
        </a>
        <button
          type="button"
          data-cursor-hover
          onClick={() => setOpen(true)}
          className="label-carved text-bone"
          aria-haspopup="true"
          aria-expanded={open}
          aria-label="Open navigation"
        >
          Menu
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-aegean text-bone"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between px-6 py-4 xs:px-10">
              <span className="label-carved text-gold-bright">Mythos</span>
              <button
                type="button"
                data-cursor-hover
                onClick={() => setOpen(false)}
                className="label-carved"
                aria-label="Close navigation"
              >
                Close
              </button>
            </div>

            <nav className="grid flex-1 grid-cols-1 content-center gap-x-12 gap-y-2 overflow-y-auto px-6 py-10 xs:px-10 md:grid-cols-2">
              {MODULES.map((m, i) => (
                <motion.a
                  key={m.href}
                  href={m.href}
                  data-cursor-hover
                  onClick={(e) => {
                    e.preventDefault()
                    go(m.href)
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 border-b border-bone/10 py-3 font-display text-2xl xs:text-3xl"
                >
                  <span className="label-carved text-gold/70">{m.n}</span>
                  <span className="transition-colors group-hover:text-gold-bright">{m.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-bone/10 px-6 py-6 xs:px-10">
              {EXTRAS.map((ex) => (
                <a
                  key={ex.href}
                  href={ex.href}
                  data-cursor-hover
                  onClick={(e) => {
                    e.preventDefault()
                    go(ex.href, ex.label === 'Study Mode')
                  }}
                  className="label-carved gold-underline text-sage"
                >
                  {ex.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

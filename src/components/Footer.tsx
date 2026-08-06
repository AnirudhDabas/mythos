import { GoldHairline } from './GoldHairline'

export function Footer() {
  return (
    <footer className="bg-aegean px-6 pb-10 pt-16 text-bone xs:px-10">
      <GoldHairline className="mb-10 opacity-40" />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl">Mythos</p>
          <p className="mt-2 max-w-md text-sm text-bone/60">
            Twelve modules. Every god, every hero, every terrible decision.
            Told the way it was told around a fire, not the way it looks in a
            textbook.
          </p>
        </div>
        <a
          href="#top"
          data-cursor-hover
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#top')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="label-carved gold-underline w-fit text-gold-bright"
        >
          Back to the top
        </a>
      </div>
      <p className="mt-10 text-xs text-bone/40">made w ♥ by ani</p>
    </footer>
  )
}

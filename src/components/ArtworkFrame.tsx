import type { Artwork } from '../content/artwork'

export function ArtworkFrame({ art, className = '' }: { art: Artwork; className?: string }) {
  return (
    <figure className={className}>
      <div className="border border-gold/40 p-1.5">
        <div
          className="overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${art.placeholder})` }}
        >
          <img
            src={art.src}
            alt={art.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full scale-100 transition-transform duration-700 ease-out hover:scale-[1.02]"
          />
        </div>
      </div>
      <figcaption className="mt-3">
        <p className="text-sm italic opacity-70">{art.caption}</p>
        <p className="label-carved mt-2 opacity-40">
          {art.artist}, <span className="not-italic">{art.title}</span>, {art.date}. {art.museum}.
        </p>
      </figcaption>
    </figure>
  )
}

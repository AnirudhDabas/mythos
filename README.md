# Mythos

A hand built exhibition of Greek mythology. Twelve modules from an actual classical mythology syllabus, done as a real website instead of a slide deck.

I'm genuinely obsessed with this stuff, Achilles and Zeus most of all, and I was tired of every mythology site looking like parchment clip art or reading like a Wikipedia summary. Somebody wrote these stories down twenty seven hundred years ago and they still hit exactly as hard as anything written this year. I wanted something that looked like a museum and sounded like a person who actually cares, not a professor reading off slides.

It's also just a real study resource, because I'm using it for that too. Every myth in here is accurate. The Olympians have flashcards, the Theogony succession has a speed recap, the theorists get a cheat sheet.

## What's in here

The Theogony as a scroll driven succession timeline, gold lines drawing out the family tree as you go down it. All thirteen Olympians, yes thirteen, Hestia and Dionysus both kept their seats since the ancient sources never agreed on who actually gets cut. The Underworld, both cursed bloodlines, the Trojan War with a real Achilles moment, the Odyssey as a route you click through stop by stop, the Heroes, and a Sources module for who actually wrote all of this down.

Four interactive pieces: a relationship web for the gods, a curse tree for both cursed families, an Achilles choice you actually make yourself, and a full study mode for exam week.

Custom cursor with a trailing tail, real museum art pulled from Wikimedia Commons and optimized so it doesn't take forever to load, and one genuine WebGL moment in the hero.

## Stack

Vite, React, TypeScript, Tailwind with a fully custom theme. GSAP for the scroll driven pieces, Framer Motion for everything else, Lenis underneath for the smooth scroll. Content lives separately from components in `src/content`, so the same god data powers the gallery, the flashcards, and the relationship web without copying anything three times over.

## Running it

```bash
npm install
npm run dev
```

Build with `npm run build`, preview with `npm run preview`, lint with `npm run lint`.

Artwork is already downloaded and optimized in `public/art`. To rerun that pipeline, `node scripts/fetch-and-optimize-art.mjs` pulls from the manifest, downloads into `art-src/` (gitignored), and spits out optimized webp plus blur up placeholders.

made w ♥ by ani

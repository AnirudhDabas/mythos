# Mythos

A hand built exhibition of Greek mythology. Twelve modules from an actual classical mythology syllabus, done as a real website instead of a slide deck, because these stories deserve better than bullet points.

## Why this exists

I love this material. Especially Achilles, especially Zeus. Somebody wrote these stories down twenty seven hundred years ago and they still hit exactly as hard as anything written this year. I wanted a site that looked like a museum and read like a person who actually cares about the material, not a textbook and not a listicle. Museum eyes, group chat mouth. That contrast is the whole idea.

It is also just a real study resource. Every myth in here is accurate. The Twelve Olympians have flashcards. The Theogony succession has a speed recap. The theorists get a cheat sheet. If you are cramming for a mythology exam, Study Mode is built for exactly that.

## What is actually in here

- The Theogony as a scroll driven succession timeline, gold genealogy lines and all. This is the flagship piece.
- All twelve Olympians (thirteen, technically, Hestia and Dionysus both get a seat here since the ancient sources never agreed on which one gets cut) with a signature myth each and a real museum bust for Zeus.
- The Underworld, the Sagas, the Trojan War, the Odyssey, the Heroes, and a Sources module covering who actually wrote all of this down.
- Four signature interactives: the Beef Web relationship map, the Curse Tree for both cursed bloodlines, the Achilles Choice, and Study Mode.
- A custom cursor with a trailing constellation tail, a scroll driven light and dark rhythm between sections, and a react-three-fiber constellation field in the hero.
- Real public domain artwork from Wikimedia Commons, sourced, optimized to webp, and captioned properly. No stock art, no AI generated paintings pretending to be Caravaggio.

## The rules I held myself to

No em dashes anywhere. Not in the copy, not in a code comment, not in this file. If a sentence wanted one, it got split into two sentences instead. Short sentences, present tense for the myths, funny where the material is actually funny, dead serious where it should hurt.

## Stack

Vite, React, TypeScript. Tailwind v4 with a fully custom theme, no default palette left reachable. GSAP and ScrollTrigger for the scroll driven pieces, Framer Motion for component level motion, Lenis for the smooth scroll underneath all of it. React Three Fiber for the one WebGL moment in the hero. Every piece of content lives in typed data files under `src/content`, separate from the components that render it, so the Olympians gallery, the flashcards, and the Beef Web can all read from the same source without copying text around.

## Running it

```bash
npm install
npm run dev
```

Build for production with `npm run build`, preview that build with `npm run preview`. `npm run lint` runs Oxlint.

Artwork is already downloaded and optimized and lives in `public/art`. If you want to re-run that pipeline, `node scripts/fetch-and-optimize-art.mjs` pulls from `scripts/artwork-manifest.mjs`, downloads into `art-src/` (gitignored), and writes optimized webp files plus blur up placeholders.

made w ♥ by ani

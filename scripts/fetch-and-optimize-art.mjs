import { mkdir, writeFile } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import sharp from 'sharp'
import { artworks } from './artwork-manifest.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC_DIR = path.join(ROOT, 'art-src')
const OUT_DIR = path.join(ROOT, 'public', 'art')

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'MythosExhibition/1.0 (educational project; contact: anirudhdabas7@gmail.com)' },
  })
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(dest, buf)
  return buf
}

async function main() {
  await mkdir(SRC_DIR, { recursive: true })
  await mkdir(OUT_DIR, { recursive: true })

  const placeholders = {}

  for (const art of artworks) {
    const srcPath = path.join(SRC_DIR, `${art.id}.jpg`)
    const outPath = path.join(OUT_DIR, `${art.id}.webp`)

    let buf
    if (existsSync(srcPath)) {
      console.log(`[skip download] ${art.id}, already in art-src/`)
      buf = await sharp(srcPath).toBuffer()
    } else {
      console.log(`[download] ${art.id}`)
      buf = await download(art.url, srcPath)
    }

    await sharp(buf)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outPath)

    const lqip = await sharp(buf)
      .resize({ width: 24 })
      .webp({ quality: 40 })
      .toBuffer()
    placeholders[art.id] = `data:image/webp;base64,${lqip.toString('base64')}`

    console.log(`[done] ${art.id}`)
  }

  await writeFile(
    path.join(ROOT, 'src', 'content', 'artworkPlaceholders.json'),
    JSON.stringify(placeholders, null, 2),
  )
  console.log('Wrote src/content/artworkPlaceholders.json')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

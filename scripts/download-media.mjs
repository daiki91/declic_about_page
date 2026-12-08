/**
 * Télécharge toutes les images Wix utilisées par le site dans public/media/
 * puis active leur utilisation locale (VITE_LOCAL_MEDIA=true dans .env.local).
 *
 *   npm run media
 *
 * Après ça, le site ne dépend plus du CDN de Wix : tu peux résilier Wix sans perdre les photos.
 */
import { readFileSync, readdirSync, mkdirSync, existsSync, writeFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'src')
const OUT = join(ROOT, 'public', 'media')
const ID = /[0-9a-f]{6}_[0-9a-f]{32}~mv2\.(?:jpe?g|png|gif|webp)/gi

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : ['.ts', '.tsx'].includes(extname(p)) ? [p] : []
  })
}

const ids = new Set()
for (const file of walk(SRC)) for (const m of readFileSync(file, 'utf8').matchAll(ID)) ids.add(m[0])

mkdirSync(OUT, { recursive: true })
console.log(`${ids.size} images à récupérer…`)

let ok = 0
for (const id of ids) {
  const dest = join(OUT, id)
  if (existsSync(dest)) { ok++; continue }
  // Version redimensionnée (max 1600 px) : bien plus légère que l'original
  const url = id.endsWith('.gif')
    ? `https://static.wixstatic.com/media/${id}`
    : `https://static.wixstatic.com/media/${id}/v1/fit/w_1600,h_1600,q_85/${id}`
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
    ok++
    console.log('  ✓', id)
  } catch (e) {
    console.warn('  ✗', id, e.message)
  }
}

if (ok < ids.size) {
  console.log(`\n${ok}/${ids.size} images récupérées. Relance « npm run media » pour réessayer les échecs ; le site continue d'utiliser le CDN Wix en attendant.`)
  process.exit(1)
}

const envFile = join(ROOT, '.env.local')
const env = existsSync(envFile) ? readFileSync(envFile, 'utf8') : ''
if (!/VITE_LOCAL_MEDIA/.test(env)) writeFileSync(envFile, env + (env && !env.endsWith('\n') ? '\n' : '') + 'VITE_LOCAL_MEDIA=true\n')

console.log(`\n${ok}/${ids.size} images dans public/media/. VITE_LOCAL_MEDIA=true ajouté à .env.local — relance « npm run dev ».`)

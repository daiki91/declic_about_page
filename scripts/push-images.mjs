/**
 * Envoie les images de public/media sur GitHub par petits paquets (2 par défaut).
 *
 *   node scripts/push-images.mjs        → 2 images par commit
 *   node scripts/push-images.mjs 1      → 1 image par commit
 *
 * 1. Si les seuls commits pas encore envoyés ne touchent que public/media,
 *    ils sont défaits (les fichiers restent sur le disque).
 * 2. Ensuite : add → commit → push, paquet par paquet.
 *    Si un push échoue, il réessaie jusqu'à 6 fois en espaçant les essais, puis s'arrête. Relance-le plus tard :
 *    il reprend là où il s'est arrêté.
 */
import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'

const SIZE = Math.max(1, Number(process.argv[2]) || 2)
const MAX_TRIES = 6
// Pause synchrone (en secondes) entre deux essais
const sleep = (sec) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, sec * 1000)
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const gitLive = (...args) => execFileSync('git', args, { stdio: 'inherit' })

git('fetch', 'origin')
const upstream = 'origin/main'

// 1. Commits locaux pas encore envoyés
const ahead = git('rev-list', `${upstream}..HEAD`).split('\n').filter(Boolean)
if (ahead.length) {
  const touched = git('diff', '--name-only', upstream, 'HEAD').split('\n').filter(Boolean)
  const onlyMedia = touched.every((f) => f.startsWith('public/media/'))
  if (onlyMedia) {
    console.log(`${ahead.length} commit(s) d'images non envoyés : on les refait en paquets de ${SIZE}.`)
    git('reset', '--soft', upstream)
    git('reset', '-q', '--', 'public/media')
  } else {
    console.log('Des commits non envoyés touchent autre chose que public/media : on les pousse d’abord tels quels.')
    gitLive('push')
  }
}

// 2. Images pas encore suivies par Git
const tracked = new Set(git('ls-tree', '-r', '--name-only', 'HEAD', '--', 'public/media').split('\n').filter(Boolean))
const files = readdirSync('public/media')
  .map((f) => `public/media/${f}`)
  .filter((f) => !tracked.has(f))
  .sort()

if (!files.length) {
  console.log('Toutes les images sont déjà dans le dépôt. Rien à faire.')
  process.exit(0)
}

const batches = []
for (let i = 0; i < files.length; i += SIZE) batches.push(files.slice(i, i + SIZE))
console.log(`${files.length} images → ${batches.length} envois.\n`)

batches.forEach((batch, i) => {
  const label = `Images ${i + 1}/${batches.length}`
  console.log(`— ${label} : ${batch.map((f) => f.split('/').pop()).join(', ')}`)
  git('add', '--', ...batch)
  git('commit', '-q', '-m', label)
  for (let attempt = 1; ; attempt++) {
    try {
      gitLive('push', '-u', 'origin', 'main')
      break
    } catch {
      if (attempt >= MAX_TRIES) {
        console.error(`\n✗ Échec de l'envoi « ${label} » après ${MAX_TRIES} essais.`)
        console.error('  Le commit est gardé en local. Relance « node scripts/push-images.mjs 1 » pour réessayer image par image,')
        console.error('  ou passe par SSH / un autre réseau.')
        process.exit(1)
      }
      const wait = attempt * 10
      console.log(`  Échec, nouvel essai dans ${wait} s (${attempt + 1}/${MAX_TRIES})…`)
      sleep(wait)
    }
  }
})

console.log('\n✓ Toutes les images sont sur GitHub.')

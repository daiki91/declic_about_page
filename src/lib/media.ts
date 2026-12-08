/**
 * Images du site.
 *
 * Par défaut, les images sont servies depuis le CDN de Wix (static.wixstatic.com),
 * redimensionnées à la volée.
 * Pour ne plus dépendre de Wix : lance `npm run media` (télécharge toutes les
 * images dans public/media/ et active VITE_LOCAL_MEDIA=true dans .env.local).
 */
const LOCAL = import.meta.env.VITE_LOCAL_MEDIA === 'true'

export function media(id: string, size = 1200): string {
  if (id.startsWith('/') || id.startsWith('http')) return id
  if (LOCAL) return `/media/${id}`
  return `https://static.wixstatic.com/media/${id}/v1/fit/w_${size},h_${size},q_85,enc_auto/${id}`
}

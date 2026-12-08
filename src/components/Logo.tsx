import { Link } from 'react-router'
import { site } from '../data/site'
import { media } from '../lib/media'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="DECLIC — accueil">
      <img src={media(site.logo, 160)} alt="" width={36} height={44} />
      <span>DECLIC</span>
    </Link>
  )
}

import { useState } from 'react'
import type { Partner } from '../data/site'
import { media } from '../lib/media'

/** Logo + nom. Sans logo (ou si l'image ne charge pas), le nom s'affiche en grand. */
export default function PartnerCard({ partner }: { partner: Partner }) {
  const [failed, setFailed] = useState(false)
  if (!partner.logo || failed) {
    return (
      <div className="partner-card">
        <strong className="partner-card__name">{partner.name}</strong>
      </div>
    )
  }
  return (
    <div className="partner-card">
      <img
        src={media(partner.logo, 300)}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
      <span className="partner-card__caption">{partner.name}</span>
    </div>
  )
}

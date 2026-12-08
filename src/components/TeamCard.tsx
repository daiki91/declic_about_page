import type { Member } from '../data/team'
import { media } from '../lib/media'

export default function TeamCard({ member }: { member: Member }) {
  return (
    <article className="team-card">
      <div className="team-card__photo">
        <img src={media(member.photo, 320)} alt={member.name} loading="lazy" />
      </div>
      <h3>{member.name}</h3>
      {member.role && <p>{member.role}</p>}
    </article>
  )
}

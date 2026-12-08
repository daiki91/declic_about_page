import { Link } from 'react-router'
import type { EventItem } from '../data/events'
import { formatDate } from '../data/events'
import { Calendar, Clock, Pin } from './Icons'

export default function EventCard({ event }: { event: EventItem }) {
  const d = event.date ? new Date(event.date + 'T00:00:00') : null
  return (
    <article className="event-card">
      <div className="event-card__date" aria-hidden>
        {d ? (
          <>
            <strong>{d.getDate()}</strong>
            <span>{d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '')}</span>
            <small>{d.getFullYear()}</small>
          </>
        ) : (
          <span>À&nbsp;venir</span>
        )}
      </div>
      <div className="event-card__body">
        <span className="tag">{event.category}</span>
        <h3><Link to={`/evenements/${event.slug}`}>{event.title}</Link></h3>
        {event.description && <p>{event.description}</p>}
        <ul className="event-meta">
          <li><Calendar width={16} height={16} />{formatDate(event.date)}</li>
          {event.start && <li><Clock width={16} height={16} />{event.start}{event.end && ` – ${event.end}`}</li>}
          {event.location && <li><Pin width={16} height={16} />{event.location}</li>}
        </ul>
      </div>
    </article>
  )
}

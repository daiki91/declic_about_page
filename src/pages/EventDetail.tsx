import { Link, useParams } from 'react-router'
import Button from '../components/Button'
import { Calendar, Clock, Pin } from '../components/Icons'
import { events, eventStatus, formatDate } from '../data/events'
import { images } from '../data/site'
import { media } from '../lib/media'
import NotFound from './NotFound'

const statusLabel = { 'a-venir': 'À venir', 'en-cours': 'En cours', passes: 'Passé' } as const

export default function EventDetail() {
  const { slug } = useParams()
  const event = events.find((e) => e.slug === slug)
  if (!event) return <NotFound />
  const status = eventStatus(event)
  const others = events.filter((e) => e.slug !== event.slug).slice(0, 3)

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text">
            <Link to="/evenements" className="back-link">← Tous les événements</Link>
            <div className="event-detail__tags">
              <span className="tag">{event.category}</span>
              <span className={`tag tag--status tag--${status}`}>{statusLabel[status]}</span>
            </div>
            <h1>{event.title}</h1>
            {event.description && <p>{event.description}</p>}
            <ul className="event-meta event-meta--lg">
              <li><Calendar width={18} height={18} />{formatDate(event.date)}</li>
              {event.start && <li><Clock width={18} height={18} />{event.start}{event.end && ` – ${event.end}`}</li>}
              {event.location && <li><Pin width={18} height={18} />{event.location}</li>}
            </ul>
            {status !== 'passes' && <Button to="/contact">S'inscrire / se renseigner</Button>}
          </div>
          <div className="page-hero__img leaf leaf--tl">
            <img src={media(event.image ?? images.pageHero, 1000)} alt="" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Autres événements</h2>
          <ul className="mini-events">
            {others.map((e) => (
              <li key={e.slug}>
                <Link to={`/evenements/${e.slug}`}>
                  <span className="tag">{e.category}</span>
                  <strong>{e.title}</strong>
                  <small>{formatDate(e.date)}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

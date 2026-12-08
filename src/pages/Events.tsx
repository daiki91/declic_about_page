import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import EventCard from '../components/EventCard'
import Button from '../components/Button'
import { events, eventsIntro, eventStatus, sortEvents } from '../data/events'
import type { EventStatus } from '../data/events'
import { images, stats } from '../data/site'

const tabs: { id: EventStatus; label: string }[] = [
  { id: 'a-venir', label: 'À venir' },
  { id: 'en-cours', label: 'En cours' },
  { id: 'passes', label: 'Passés' },
]

export default function Events() {
  const grouped = useMemo(() => {
    const g: Record<EventStatus, typeof events> = { 'a-venir': [], 'en-cours': [], passes: [] }
    events.forEach((e) => g[eventStatus(e)].push(e))
    return g
  }, [])
  const firstNonEmpty = tabs.find((t) => grouped[t.id].length > 0)?.id ?? 'a-venir'
  const [tab, setTab] = useState<EventStatus>(firstNonEmpty)
  const list = sortEvents(grouped[tab], tab)

  return (
    <>
      <PageHero title="Événements" intro={eventsIntro} image={images.pageHero} />

      <section className="stats">
        <div className="container stats__grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs" role="tablist" aria-label="Filtrer les événements">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className={`tab ${tab === t.id ? 'tab--active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
                <span className="tab__count">{grouped[t.id].length}</span>
              </button>
            ))}
          </div>

          {list.length ? (
            <div className="events__list">
              {list.map((e) => <EventCard key={e.slug} event={e} />)}
            </div>
          ) : (
            <div className="empty">
              <p>Aucun événement dans cette catégorie pour le moment.</p>
              <Button to="/contact" variant="outline">Être informé·e des prochains événements</Button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

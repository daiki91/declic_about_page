export type EventItem = {
  slug: string
  title: string
  category: string
  description: string
  /** Date ISO (AAAA-MM-JJ). Vide = date à confirmer (classé « À venir »). */
  date?: string
  /** Date de fin pour un événement sur plusieurs jours */
  endDate?: string
  start?: string
  end?: string
  location?: string
  image?: string
}

export type EventStatus = 'a-venir' | 'en-cours' | 'passes'

export const eventsIntro =
  'Participez à nos formations, ateliers, conférences et actions communautaires. Ensemble, construisons un avenir meilleur pour la Casamance.'

export const events: EventItem[] = [
  {
    slug: 'bootcamp-ecologique',
    title: 'Bootcamp écologique',
    category: 'Bootcamp',
    description: 'Mega Bootcamp',
    date: '2025-10-22',
    start: '10:00',
    end: '20:00',
    location: 'Dakar',
  },
  {
    slug: 'ecole',
    title: 'École',
    category: 'Étude',
    description: 'École Oubina',
    date: '2025-10-18',
    start: '08:30',
    end: '12:30',
    location: 'Ziguinchor',
  },
  {
    slug: 'forum-international',
    title: 'Forum International',
    category: 'Forum',
    description: 'Mega Forum',
    date: '2025-10-10',
    start: '12:00',
    end: '15:00',
    location: 'Thiès',
  },
  {
    slug: 'formation-entrepreneuriat',
    title: 'Formation Entrepreneuriat',
    category: 'Formation',
    description:
      "Formation intensive sur les techniques de leadership et management d'équipe destinée aux jeunes de 18-35 ans.",
    date: '2025-09-28',
    start: '10:00',
    end: '13:00',
    location: 'Université Assane SECK de Ziguinchor',
  },
  {
    slug: 'formation-leadership-jeunesse',
    title: 'Formation Leadership Jeunesse',
    category: 'Formation',
    description:
      "Formation intensive sur les techniques de leadership et management d'équipe destinée aux jeunes de 18-35 ans.",
    date: '2025-08-18',
    start: '09:00',
    end: '17:30',
    location: 'Centre DECLIC, Ziguinchor',
  },
  {
    slug: 'graduation-licence-ingenierie-informatique',
    title: 'Graduation de la licence Ingénierie informatique',
    category: 'Cérémonie',
    description: '',
  },
]

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}

/** Statut calculé automatiquement à partir des dates — plus besoin de le mettre à jour à la main. */
export function eventStatus(e: EventItem, now = new Date()): EventStatus {
  if (!e.date) return 'a-venir'
  const today = startOfDay(now)
  const start = startOfDay(new Date(e.date + 'T00:00:00'))
  const end = startOfDay(new Date((e.endDate ?? e.date) + 'T00:00:00'))
  if (today < start) return 'a-venir'
  if (today > end) return 'passes'
  return 'en-cours'
}

export function formatDate(iso?: string) {
  if (!iso) return 'Date à confirmer'
  return new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** Tri : à venir par date croissante, passés du plus récent au plus ancien */
export function sortEvents(list: EventItem[], status: EventStatus) {
  return [...list].sort((a, b) => {
    const da = a.date ?? '9999'
    const db = b.date ?? '9999'
    return status === 'passes' ? db.localeCompare(da) : da.localeCompare(db)
  })
}

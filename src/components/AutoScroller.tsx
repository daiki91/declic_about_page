import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, Pause, Play } from './Icons'

type Props = {
  /** Nom de la liste, lu par les lecteurs d'écran */
  label: string
  children: ReactNode
  /** Défilement automatique en boucle */
  autoPlay?: boolean
  /** Vitesse du défilement, en pixels par seconde */
  speed?: number
  rows?: 1 | 2
}

/**
 * Liste horizontale qui défile toute seule.
 * Se met en pause au survol, au toucher et au clavier ; les flèches permettent d'avancer ou de reculer.
 * Si le visiteur a demandé moins d'animations (réglage système), la liste reste fixe et se parcourt à la main.
 */
export default function AutoScroller({ label, children, autoPlay = false, speed = 45, rows = 1 }: Props) {
  const viewport = useRef<HTMLDivElement>(null)
  const group = useRef<HTMLDivElement>(null)
  const hovered = useRef(false)
  const focused = useRef(false)
  const resumeAt = useRef(0)
  const [loop, setLoop] = useState(false)
  const [playing, setPlaying] = useState(true)

  // La boucle n'a de sens que si la liste dépasse la largeur visible
  useEffect(() => {
    const el = viewport.current
    const g = group.current
    if (!autoPlay || !el || !g) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setLoop(!reduced.matches && g.offsetWidth > el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    ro.observe(g)
    reduced.addEventListener('change', update)
    return () => {
      ro.disconnect()
      reduced.removeEventListener('change', update)
    }
  }, [autoPlay])

  useEffect(() => {
    const el = viewport.current
    const g = group.current
    if (!loop || !playing || !el || !g) return
    let frame = 0
    let last = 0
    let pos = el.scrollLeft

    const step = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 0
      last = now
      if (hovered.current || focused.current || now < resumeAt.current) {
        pos = el.scrollLeft
      } else {
        // Le visiteur a fait défiler la liste lui-même : on repart de là
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft
        pos += (speed * dt) / 1000
        if (pos >= g.offsetWidth) pos -= g.offsetWidth
        el.scrollLeft = pos
      }
      frame = requestAnimationFrame(step)
    }

    // Aucune animation tant que la liste n'est pas à l'écran
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(step)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [loop, playing, speed])

  const hold = (ms: number) => {
    resumeAt.current = performance.now() + ms
  }

  function move(direction: 1 | -1) {
    const el = viewport.current
    const g = group.current
    if (!el || !g) return
    hold(3000)
    const distance = el.clientWidth * 0.8
    const max = el.scrollWidth - el.clientWidth
    if (loop) {
      if (direction === 1 && el.scrollLeft >= g.offsetWidth) el.scrollLeft -= g.offsetWidth
      if (direction === -1 && el.scrollLeft < distance) el.scrollLeft += g.offsetWidth
    } else if (direction === 1 && el.scrollLeft >= max - 2) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
      return
    } else if (direction === -1 && el.scrollLeft <= 2) {
      el.scrollTo({ left: max, behavior: 'smooth' })
      return
    }
    el.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  const groupClass = `scroller__group ${rows === 2 ? 'scroller__group--2' : ''}`.trim()

  return (
    <div className="scroller">
      <div
        ref={viewport}
        className="scroller__viewport"
        role="region"
        aria-label={label}
        tabIndex={0}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') hovered.current = true }}
        onPointerLeave={() => { hovered.current = false }}
        onFocus={(e) => { focused.current = e.target.matches(':focus-visible') }}
        onBlur={() => { focused.current = false }}
        onTouchStart={() => hold(4000)}
        onTouchMove={() => hold(4000)}
        onWheel={() => hold(1500)}
      >
        <div ref={group} className={groupClass}>{children}</div>
        {/* Copie qui rend la boucle continue, ignorée par le clavier et les lecteurs d'écran */}
        {loop && <div className={groupClass} aria-hidden inert>{children}</div>}
      </div>
      <div className="scroller__controls">
        <button type="button" onClick={() => move(-1)} aria-label={`${label} : précédent`}>
          <ArrowRight width={18} height={18} className="scroller__prev" />
        </button>
        {loop && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? `${label} : mettre en pause` : `${label} : reprendre le défilement`}
          >
            {playing ? <Pause width={18} height={18} /> : <Play width={18} height={18} />}
          </button>
        )}
        <button type="button" onClick={() => move(1)} aria-label={`${label} : suivant`}>
          <ArrowRight width={18} height={18} />
        </button>
      </div>
    </div>
  )
}

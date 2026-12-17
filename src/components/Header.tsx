import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import Logo from './Logo'
import Button from './Button'
import { ChevronDown, Close, Menu } from './Icons'
import { events } from '../data/events'
import { site } from '../data/site'

type NavItem = { label: string; to: string; children?: { label: string; to: string }[] }

const nav: NavItem[] = [
  { label: 'À propos', to: '/#a-propos', children: [{ label: "L'équipe", to: '/equipe' }] },
  { label: 'Nos projets', to: '/projets' },
  {
    label: 'Événements',
    to: '/evenements',
    children: events.map((e) => ({ label: e.title, to: `/evenements/${e.slug}` })),
  },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navigation principale">
          <ul className="nav__list">
            {nav.map((item) => (
              <li key={item.label} className={`nav__item ${item.children ? 'nav__item--has-children' : ''}`}>
                {item.to.includes('#') ? (
                  <Link to={item.to} className="nav__link">{item.label}</Link>
                ) : (
                  <NavLink to={item.to} end className="nav__link">{item.label}</NavLink>
                )}
                {item.children && (
                  <>
                    <ChevronDown className="nav__chevron" width={14} height={14} />
                    <ul className="nav__dropdown">
                      {item.to === '/evenements' && (
                        <li><Link to="/evenements" className="nav__dropdown-all">Tous les événements</Link></li>
                      )}
                      {item.children.map((c) => (
                        <li key={c.to}><Link to={c.to}>{c.label}</Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
          <Button to={site.joinUrl} className="nav__cta">Rejoignez-nous</Button>
        </nav>
        <button
          className="header__burger"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

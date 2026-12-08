import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import Logo from './Logo'
import { Mail, Phone, Pin, SocialIcon } from './Icons'
import { images, site, socials } from '../data/site'
import { media } from '../lib/media'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const activeSocials = socials.filter((s) => s.href)

  function subscribe(e: FormEvent) {
    e.preventDefault()
    // TODO : brancher un service d'emailing (Brevo, Mailchimp…). En attendant : e-mail pré-rempli.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Inscription newsletter')}&body=${encodeURIComponent(`Merci de m'inscrire à la newsletter DECLIC : ${email}`)}`
    setDone(true)
  }

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p className="footer__tagline">{site.tagline}</p>
          {activeSocials.length > 0 && (
            <ul className="footer__socials">
              {activeSocials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                    <SocialIcon name={s.name} width={20} height={20} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="footer__nav" aria-label="Pied de page">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/#a-propos">À propos</Link></li>
            <li><Link to="/equipe">L'équipe</Link></li>
            <li><Link to="/projets">Nos projets</Link></li>
            <li><Link to="/evenements">Événements</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <div className="footer__contact">
          <h3>Contact</h3>
          <ul>
            <li><Mail width={18} height={18} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Phone width={18} height={18} /><a href={`tel:${site.phone.replace(/\s/g, '')}`}>Tél. {site.phone}</a></li>
            <li><Pin width={18} height={18} /><span>{site.address}, {site.country}</span></li>
          </ul>
          <form className="newsletter" onSubmit={subscribe}>
            <label htmlFor="nl-email">Recevez nos actualités</label>
            <div className="newsletter__row">
              <input
                id="nl-email"
                type="email"
                required
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">{done ? 'Merci !' : "S'abonner"}</button>
            </div>
          </form>
        </div>

        <div className="footer__photo leaf leaf--tr">
          <img src={media(images.footer, 800)} alt="Participants d'un atelier DECLIC en plein air" loading="lazy" />
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© DECLIC {new Date().getFullYear()}</span>
        <span>Ziguinchor · Casamance · Sénégal</span>
      </div>
    </footer>
  )
}

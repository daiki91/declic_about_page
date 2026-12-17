import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import PageHero from '../components/PageHero'
import { Mail, Phone, Pin } from '../components/Icons'
import { engagementCards, images, site } from '../data/site'
import { media } from '../lib/media'

const reasons = [
  'Participer à nos ateliers',
  'Devenir partenaire',
  'Devenir bénévole',
  'Contribuer / faire un don',
  'Autre demande',
]

type Form = { firstName: string; lastName: string; email: string; phone: string; reason: string; message: string }

/**
 * Envoi du formulaire.
 * Pour recevoir les messages sans passer par le client mail du visiteur,
 * crée un formulaire sur https://formspree.io (gratuit) et renseigne
 * VITE_FORMSPREE_ID dans .env.local. Sans cette variable, on ouvre un e-mail pré-rempli.
 */
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined

export default function Contact() {
  const [params] = useSearchParams()
  const initialReason = reasons.find((r) => r === params.get('sujet')) ?? ''
  const [form, setForm] = useState<Form>({ firstName: '', lastName: '', email: '', phone: '', reason: initialReason, message: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const update = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    const body = `Nom : ${form.firstName} ${form.lastName}\nE-mail : ${form.email}\nTéléphone : ${form.phone || '—'}\nJe souhaite : ${form.reason}\n\n${form.message}`

    if (!FORMSPREE_ID) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[Site] ${form.reason}`)}&body=${encodeURIComponent(body)}`
      setState('sent')
      return
    }
    setState('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  function pick(subject: string) {
    setForm((f) => ({ ...f, reason: subject }))
    document.getElementById('formulaire')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <PageHero
        title="Rejoignez notre mission"
        intro="Vous souhaitez participer à nos ateliers ? Devenir partenaire ? Devenir bénévole ? Écrivez-nous, nous vous répondrons rapidement."
        image={images.pageHero}
      />

      <section className="section">
        <div className="container engage__grid">
          {engagementCards.map((c, i) => (
            <article key={c.title} className="engage-card">
              <div className={`engage-card__img leaf ${i % 2 ? 'leaf--tl' : 'leaf--tr'}`}>
                <img src={media(c.image, 700)} alt="" loading="lazy" />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.href ? (
                <a className="btn btn--outline" href={c.href} target="_blank" rel="noreferrer">Voir sur NOKEN</a>
              ) : (
                <button className="btn btn--outline" onClick={() => pick(c.subject)}>Nous écrire</button>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section contact" id="formulaire">
        <div className="container contact__grid">
          <div className="contact__info">
            <h2>Contactez-nous</h2>
            <p>Remplissez ce formulaire ou contactez directement notre équipe à Ziguinchor.</p>
            <ul>
              <li><Mail /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Phone /><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
              <li><Pin /><span>{site.address}, {site.country}</span></li>
            </ul>
          </div>

          {state === 'sent' ? (
            <div className="form-card form-card--done">
              <h3>Merci !</h3>
              <p>
                {FORMSPREE_ID
                  ? 'Votre message a bien été envoyé. Nous revenons vers vous très vite.'
                  : 'Votre logiciel de messagerie s’est ouvert avec votre message pré-rempli : il ne reste plus qu’à l’envoyer.'}
              </p>
              <button className="link-btn" onClick={() => setState('idle')}>Envoyer un autre message</button>
            </div>
          ) : (
            <form className="form-card" onSubmit={submit}>
              <div className="field-row">
                <label>Prénom*<input required value={form.firstName} onChange={update('firstName')} autoComplete="given-name" /></label>
                <label>Nom de famille*<input required value={form.lastName} onChange={update('lastName')} autoComplete="family-name" /></label>
              </div>
              <div className="field-row">
                <label>E-mail*<input type="email" required value={form.email} onChange={update('email')} autoComplete="email" /></label>
                <label>Téléphone<input type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" /></label>
              </div>
              <label>Je souhaite*
                <select required value={form.reason} onChange={update('reason')}>
                  <option value="" disabled>Dites-nous comment vous souhaitez nous accompagner</option>
                  {reasons.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
              <label>Message*<textarea required rows={5} value={form.message} onChange={update('message')} /></label>
              {state === 'error' && <p className="form-error">L’envoi a échoué. Réessayez ou écrivez-nous à {site.email}.</p>}
              <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
                <span>{state === 'sending' ? 'Envoi…' : 'Soumettre'}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

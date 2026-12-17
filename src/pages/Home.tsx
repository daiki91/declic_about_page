import { Link } from 'react-router'
import Button from '../components/Button'
import AutoScroller from '../components/AutoScroller'
import PartnerCard from '../components/PartnerCard'
import TeamCard from '../components/TeamCard'
import ProjectCard from '../components/ProjectCard'
import { ServiceIcon } from '../components/Icons'
import { aboutText, images, partners, results, services, site, values, valuesStatement } from '../data/site'
import { team } from '../data/team'
import { projects } from '../data/projects'
import { media } from '../lib/media'

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <span className="blob blob--green hero__blob-1" aria-hidden />
        <span className="blob blob--blue hero__blob-2" aria-hidden />
        <div className="container hero__grid">
          <div className="hero__img hero__img--a leaf leaf--tl">
            <img src={media(images.heroLeft, 1000)} alt="Animateurs DECLIC accompagnant des jeunes lors d'un atelier" />
          </div>
          <div className="hero__text">
            <h1>{site.name}</h1>
            <p className="hero__tagline">{site.tagline}</p>
            <Button to="/projets">Découvrir nos projets</Button>
          </div>
          <div className="hero__img hero__img--b leaf leaf--tr">
            <img src={media(images.heroRight, 1000)} alt="Jeunes réunis lors d'une session de sensibilisation" />
          </div>
        </div>
      </section>

      {/* QUI EST DECLIC */}
      <section className="section about" id="a-propos">
        <div className="container about__grid">
          <div className="about__img leaf leaf--tr">
            <img src={media(images.about, 900)} alt="Une volontaire DECLIC" loading="lazy" />
          </div>
          <div className="about__text">
            <p className="eyebrow">À propos de nous</p>
            <h2>Qui est DECLIC ?</h2>
            <p className="lead">{aboutText.intro}</p>
            <p>{aboutText.story}</p>
            <p>{aboutText.prioritiesIntro}</p>
            <ul className="checklist">
              {aboutText.priorities.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p>{aboutText.dream}</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Nos services</p>
              <h2>C'est ainsi que nous créons la transformation.</h2>
            </div>
          </div>
          <div className="services__grid">
            {services.map((s) => (
              <article key={s.title} className="service">
                <div className={`service__icon leaf leaf--tl tone--${s.tone}`}>
                  <ServiceIcon name={s.icon} width={30} height={30} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="values">
        <div className="values__photo">
          <img src={media(images.values, 1100)} alt="Femmes et hommes engagés avec DECLIC" loading="lazy" />
        </div>
        <div className="values__content">
          <p className="values__statement">{valuesStatement}</p>
          <h2>Nos valeurs</h2>
          <ul className="values__list">
            {values.map((v, i) => (
              <li key={v} className={`leaf ${i % 2 ? 'leaf--tl' : 'leaf--br'}`}>{v}</li>
            ))}
          </ul>
          <Button to={site.joinUrl} variant="light">Rejoignez-nous</Button>
        </div>
      </section>

      {/* EQUIPE */}
      <section className="section team">
        <div className="container">
          <div className="section-head">
            <h2>Rencontrez l'équipe</h2>
            <Link to="/equipe" className="link-arrow">Voir toute l'équipe →</Link>
          </div>
          <AutoScroller label="Membres de l'équipe" autoPlay>
            {team.map((m) => <TeamCard key={m.name} member={m} />)}
          </AutoScroller>

          <div className="results">
            <h2>Nos résultats majeurs</h2>
            <ul className="results__grid">
              {results.map((r) => (
                <li key={r.label}>
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                  <small>{r.project}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROJETS */}
      <section className="section home-projects">
        <div className="container">
          <div className="section-head">
            <h2>Projets</h2>
            <Link to="/projets" className="link-arrow">Tous nos projets →</Link>
          </div>
          <AutoScroller label="Projets" rows={2}>
            {projects.map((p, i) => <ProjectCard key={p.slug} project={p} compact index={i} />)}
          </AutoScroller>
        </div>
      </section>

      {/* PARTENAIRES */}
      <section className="section partners">
        <div className="container">
          <h2>Partenaires</h2>
          <AutoScroller label="Partenaires" autoPlay>
            {partners.map((p) => <PartnerCard key={p.name} partner={p} />)}
          </AutoScroller>
          <div className="partners__cta">
            <Button to="/contact">Contact</Button>
          </div>
        </div>
      </section>
    </>
  )
}

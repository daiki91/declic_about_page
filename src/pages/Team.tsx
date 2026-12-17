import PageHero from '../components/PageHero'
import TeamCard from '../components/TeamCard'
import Button from '../components/Button'
import { site } from '../data/site'
import { team } from '../data/team'

export default function Team() {
  return (
    <>
      <PageHero
        title="Les membres de notre équipe"
        intro="Une équipe engagée, basée à Ziguinchor, qui accompagne au quotidien les jeunes, les femmes et les communautés de Casamance."
      />
      <section className="section team">
        <div className="container">
          <div className="team__grid">
            {team.map((m) => <TeamCard key={m.name} member={m} />)}
          </div>
          <div className="center-cta">
            <Button to={site.joinUrl}>Rejoindre l'aventure</Button>
          </div>
        </div>
      </section>
    </>
  )
}

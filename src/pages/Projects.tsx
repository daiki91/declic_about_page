import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import { projects, projectsIntro } from '../data/projects'
import { images } from '../data/site'

export default function Projects() {
  return (
    <>
      <PageHero title="Nos projets" intro={projectsIntro} image={images.heroRight} />
      <section className="section">
        <div className="container projects__grid">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </section>
    </>
  )
}

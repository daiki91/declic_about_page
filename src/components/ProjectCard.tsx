import { useState } from 'react'
import type { Project } from '../data/projects'
import { media } from '../lib/media'

type Props = { project: Project; compact?: boolean; index?: number }

export default function ProjectCard({ project, compact = false, index = 0 }: Props) {
  const [expanded, setExpanded] = useState(false)
  const img = compact ? project.homeImage ?? project.image : project.image
  const long = project.description.length > 220

  return (
    <article className={`project-card ${compact ? 'project-card--compact' : ''}`}>
      <div className={`project-card__media ${index % 2 ? 'leaf leaf--tl' : 'leaf leaf--tr'}`}>
        {img ? (
          <img src={media(img, 900)} alt={project.title} loading="lazy" />
        ) : (
          <div className={`project-card__placeholder tone-${index % 3}`} aria-hidden>
            <span>{project.title.replace(/[«»"“”?]/g, '').trim().slice(0, 1)}</span>
          </div>
        )}
      </div>
      <div className="project-card__body">
        <h3>{project.title}</h3>
        {project.period && (
          <p className="project-card__meta">{project.period}{project.partner && ` · ${project.partner}`}</p>
        )}
        {!compact && (
          project.description ? (
            <>
              <p className={long && !expanded ? 'clamp' : ''}>{project.description}</p>
              {long && (
                <button className="link-btn" onClick={() => setExpanded((v) => !v)}>
                  {expanded ? 'Réduire' : 'Lire la suite'}
                </button>
              )}
            </>
          ) : (
            <p className="muted">Description à venir.</p>
          )
        )}
      </div>
    </article>
  )
}

import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading'
import { ExternalLink } from '../../components/ExternalLink'
import { profile } from '../../core/config/profile'
import { ProjectCard } from './ProjectCard'
import { projects, type ProjectCategory } from './projects.data'
import './projects.css'

const filters = ['Selected work', 'Full stack', 'Experiments', 'Data & Python'] as const
type Filter = 'Selected work' | ProjectCategory

export function Projects() {
  const [filter, setFilter] = useState<Filter>('Selected work')
  const visible = projects.filter((project) =>
    filter === 'Selected work' ? project.featured : project.category === filter,
  )
  const archive = projects.filter((project) => !project.featured)

  return (
    <section id="work" className="section projects-section" aria-labelledby="work-title">
      <div className="container">
        <div id="work-title">
          <SectionHeading label="Selected work" title="Ideas, made tangible.">
            A few things I’ve built — to solve a problem, explore an idea, or learn something the
            hard way.
          </SectionHeading>
        </div>
        <div className="project-filter-bar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item}
                aria-pressed={filter === item}
                aria-controls="project-grid"
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="project-count" role="status">
            {visible.length} projects
          </p>
        </div>
        <div className="project-grid" id="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
        {filter === 'Selected work' && (
          <details className="project-archive">
            <summary>
              More from the archive{' '}
              <span>
                {archive.length} projects <Plus size={17} aria-hidden="true" />
              </span>
            </summary>
            <div>
              {archive.map((project) => (
                <div className="archive-row" key={project.name}>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.category}</p>
                  </div>
                  <p>{project.description}</p>
                  <ExternalLink
                    className="archive-link"
                    href={project.source}
                    aria-label={`View ${project.name} on GitHub (opens in new tab)`}
                  >
                    <ArrowUpRight size={22} />
                  </ExternalLink>
                </div>
              ))}
            </div>
          </details>
        )}
        <div className="projects-footer">
          <p>There’s always something else in progress.</p>
          <ExternalLink className="text-link" href={profile.github}>
            Find me on GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}

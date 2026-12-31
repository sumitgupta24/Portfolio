import { ArrowUpRight, CodeXml } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { TagList } from '../../components/TagList'
import { asset } from '../../core/config/profile'
import type { Project } from './projects.data'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ExternalLink
        href={project.live || project.source}
        className={`project-preview preview--${project.tone}`}
      >
        <div className="preview-topline">
          <span>{project.category}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </div>
        <div className="preview-browser">
          <div className="browser-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{project.name.toLowerCase().replaceAll(' ', '')}</span>
          </div>
          <img
            src={asset(`images/${project.image}`)}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            width="1200"
            height="750"
          />
        </div>
        <span className="sr-only">
          Open {project.name} {project.live ? 'live site' : 'source code'} in a new tab
        </span>
      </ExternalLink>
      <div className="project-heading">
        <h3>{project.name}</h3>
        <div className="project-links">
          <ExternalLink
            href={project.source}
            aria-label={`${project.name} source code on GitHub (opens in new tab)`}
          >
            <CodeXml size={18} />
          </ExternalLink>
          {project.live && (
            <ExternalLink
              href={project.live}
              aria-label={`${project.name} live site (opens in new tab)`}
            >
              <ArrowUpRight size={20} />
            </ExternalLink>
          )}
        </div>
      </div>
      <p className="project-description">{project.description}</p>
      <TagList items={project.stack} />
    </article>
  )
}

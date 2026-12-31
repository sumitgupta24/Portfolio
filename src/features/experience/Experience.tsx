import { BriefcaseBusiness, MoveUpRight } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading'
import { TagList } from '../../components/TagList'
import { experience } from './experience.data'
import './experience.css'

export function Experience() {
  return (
    <section id="experience" className="section container" aria-labelledby="experience-title">
      <SectionHeading label="Experience" title="From intern to engineer.">
        Learning by shipping, taking ownership, and solving problems that show up in the real world.
      </SectionHeading>
      <div className="company-strip">
        <div className="company-identity">
          <div className="company-mark" aria-hidden="true">
            v.
          </div>
          <div>
            <h3 id="experience-title">Vutto</h3>
            <p>Consumer products & operational systems</p>
          </div>
        </div>
        <span className="company-tenure">
          <BriefcaseBusiness size={15} aria-hidden="true" /> July 2026 — Present
        </span>
      </div>
      <div className="experience-timeline">
        {experience.map((job) => (
          <article className={`experience-row ${job.current ? 'is-current' : ''}`} key={job.role}>
            <div className="experience-date">
              <span className="timeline-marker" />
              {job.start} — {job.end}
              {job.current && (
                <span className="current-badge">
                  Current role <MoveUpRight size={11} aria-hidden="true" />
                </span>
              )}
            </div>
            <div className="experience-details">
              <h3>{job.role}</h3>
              <p className="experience-summary">{job.summary}</p>
              <ul className="contribution-list">
                {job.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
              <TagList items={job.technologies} />
            </div>
          </article>
        ))}
      </div>
      <div className="experience-note">
        <span>My approach</span>
        <p>
          Understand the problem. Build the simplest useful version. Make it better as the product
          grows.
        </p>
      </div>
    </section>
  )
}

import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { TagList } from '../../components/TagList'
import { asset } from '../../core/config/profile'
import { capabilities, codingProfiles } from './about.data'
import './about.css'

export function About() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <p className="section-kicker">A little about me</p>
      <div className="about-grid">
        <div className="about-photo">
          <img
            src={asset('images/1000042318.jpg')}
            alt="Sumit Gupta outdoors in the mountains"
            width="2199"
            height="1848"
            loading="lazy"
            decoding="async"
          />
          <span>Somewhere beyond the screen.</span>
        </div>
        <div className="about-copy">
          <h2 id="about-title">
            Curious by default.
            <br />
            An engineer by practice.
          </h2>
          <p>
            I’m Sumit, a software engineer who likes understanding the whole picture. The interface,
            the service behind it, and the little decisions that make a product work better.
          </p>
          <p>
            At Vutto, that means working across mobile, web, backend systems, and the tools our
            operations teams use. Outside work, I build side projects, solve programming problems,
            and follow cricket with the same attention I bring to a tricky bug.
          </p>
          <div className="education">
            <GraduationCap size={21} aria-hidden="true" />
            <div>
              <h3>Vellore Institute of Technology</h3>
              <p>B.Tech in Computer Science & Engineering</p>
              <span>2022 — 2026 · Vellore, India</span>
            </div>
          </div>
          <details className="earlier-education">
            <summary>Earlier education</summary>
            <p>
              <strong>Annie Besant International School</strong>
              <br />
              Higher Secondary, Science · 2019–2021 · Patna
            </p>
            <p>
              <strong>D.A.V Sushil Kedia Vishwa Bharati School</strong>
              <br />
              Secondary Education · 2006–2019 · Kathmandu
            </p>
          </details>
        </div>
      </div>
      <div className="capabilities">
        <div className="capabilities-intro">
          <h3>
            A toolkit for
            <br />
            the whole product.
          </h3>
          <p>
            Different problems, different tools.
            <br />
            These are the ones I reach for.
          </p>
        </div>
        <div className="capability-list">
          {capabilities.map((capability) => (
            <div className="capability" key={capability.area}>
              <div>
                <h3>{capability.area}</h3>
                <p>{capability.detail}</p>
              </div>
              <TagList items={capability.tools} />
            </div>
          ))}
        </div>
      </div>
      <div className="coding-profiles">
        <div>
          <h3>Keeping the problem-solving muscle sharp.</h3>
          <p>You’ll also find me here.</p>
        </div>
        <div>
          {codingProfiles.map((codingProfile) => (
            <ExternalLink key={codingProfile.name} className="text-link" href={codingProfile.href}>
              {codingProfile.name} <ArrowUpRight size={15} aria-hidden="true" />
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  )
}

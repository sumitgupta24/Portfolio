import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { SystemDiagram } from './SystemDiagram'
import './home.css'

export function Hero() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-intro">
            <span className="hero-intro-line" /> Software engineer. Product thinker.
          </p>
          <h1 id="hero-title">
            I build products.
            <br />
            And what
            <br className="desktop-break" /> powers them.
          </h1>
          <p className="hero-description">
            Hey, I’m Sumit. I turn complex problems into useful software — from the app in your hand
            to the systems behind it.
          </p>
          <div className="hero-actions">
            <a className="button" href="#work">
              Explore my work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a className="hero-contact" href="#contact">
              Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-current">
            <span className="signal-dot" />
            <span>
              Currently building at <a href="#experience">Vutto</a>
            </span>
          </div>
        </div>
        <SystemDiagram />
      </div>
      <div className="hero-bottom">
        <p>
          Interfaces with purpose.
          <br />
          <span>Systems built to grow.</span>
        </p>
        <ul aria-label="Production stack">
          <li>Go</li>
          <li>React Native</li>
          <li>Node.js</li>
          <li>PostgreSQL</li>
          <li>AWS</li>
          <li>Next.js</li>
        </ul>
        <a className="scroll-link" href="#experience" aria-label="Scroll to experience">
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  )
}

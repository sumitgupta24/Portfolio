import { useState } from 'react'
import { Braces, Cloud, Database, Layers3, Server, Smartphone } from 'lucide-react'

const layers = {
  client: {
    title: 'The experience',
    detail:
      'React Native for mobile. React and Next.js for the web. Thoughtful interfaces, backed by dependable services.',
  },
  services: {
    title: 'The engine room',
    detail:
      'Go and Node.js services, caching, inspection automation, and image processing. Built around real product workflows.',
  },
  data: {
    title: 'The foundation',
    detail:
      'PostgreSQL for application data and AWS for cloud infrastructure. Thinking about performance as the product grows.',
  },
} as const

type Layer = keyof typeof layers

export function SystemDiagram() {
  const [selected, setSelected] = useState<Layer>('services')
  const active = layers[selected]

  return (
    <div className="system-card">
      <div className="system-toolbar">
        <span>
          <span className="system-status" /> From tap to scale
        </span>
        <Layers3 size={17} aria-hidden="true" />
      </div>
      <div className="system-canvas">
        <div className="system-grid" aria-hidden="true" />
        <div className="system-intro">
          <span>A stack I work with</span>
          <span>Explore each layer</span>
        </div>
        <div className="system-flow" role="group" aria-label="Explore my engineering stack">
          <svg
            className="system-connectors"
            viewBox="0 0 430 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M74 92V124H215V151M358 92V124H215M215 214V235" />
            <circle cx="215" cy="124" r="4" />
          </svg>
          <button
            className={`system-node node-client ${selected === 'client' ? 'is-selected' : ''}`}
            onClick={() => setSelected('client')}
            aria-pressed={selected === 'client'}
            aria-controls="system-description"
          >
            <span className="node-icon">
              <Smartphone size={21} aria-hidden="true" />
            </span>
            <strong>Client</strong>
            <span>React Native / Next.js</span>
          </button>
          <button
            className={`system-node node-data ${selected === 'data' ? 'is-selected' : ''}`}
            onClick={() => setSelected('data')}
            aria-pressed={selected === 'data'}
            aria-controls="system-description"
          >
            <span className="node-icon">
              <Database size={21} aria-hidden="true" />
            </span>
            <strong>Data & cloud</strong>
            <span>PostgreSQL / AWS</span>
          </button>
          <button
            className={`system-node node-services ${selected === 'services' ? 'is-selected' : ''}`}
            onClick={() => setSelected('services')}
            aria-pressed={selected === 'services'}
            aria-controls="system-description"
          >
            <span className="node-icon">
              <Server size={21} aria-hidden="true" />
            </span>
            <strong>Services</strong>
            <span>Go / Node.js / Caching</span>
          </button>
          <div className="system-base" aria-hidden="true">
            <Braces size={16} />
            <span>Build. Ship. Improve.</span>
            <Cloud size={17} />
          </div>
        </div>
        <div
          id="system-description"
          className="system-description"
          aria-live="polite"
          aria-atomic="true"
        >
          <strong>{active.title}</strong>
          <p>{active.detail}</p>
        </div>
      </div>
      <div className="system-caption">
        <span className="signal-dot" /> An exploration of my stack, not a production architecture.
      </div>
    </div>
  )
}

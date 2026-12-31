import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { profile } from '../../core/config/profile'
import './contact.css'

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-topline">
          <span className="contact-label">
            <span /> Open to good conversations
          </span>
          <Mail size={23} aria-hidden="true" />
        </div>
        <div className="contact-main">
          <div>
            <h2 id="contact-title">
              Have a good problem?
              <br />
              Let’s work through it.
            </h2>
            <p>
              A product idea, an engineering challenge, or just a conversation about building
              things. My inbox is open.
            </p>
          </div>
          <a
            className="contact-arrow"
            href={`mailto:${profile.email}`}
            aria-label="Email Sumit Gupta"
          >
            <ArrowUpRight size={50} strokeWidth={1.2} />
          </a>
        </div>
        <div className="contact-bottom">
          <div className="contact-email-group">
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              className="copy-email"
              onClick={copyEmail}
              aria-label={copyState === 'copied' ? 'Email address copied' : 'Copy email address'}
            >
              {copyState === 'copied' ? <Check size={17} /> : <Copy size={17} />}
            </button>
            <p className="copy-status" role="status">
              {copyState === 'copied'
                ? 'Email copied to clipboard.'
                : copyState === 'error'
                  ? 'Copy unavailable. Select the address or open your email app.'
                  : 'Say hello by email.'}
            </p>
          </div>
          <div className="contact-socials">
            <ExternalLink href={profile.github}>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </ExternalLink>
            <ExternalLink href={profile.linkedin}>
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}

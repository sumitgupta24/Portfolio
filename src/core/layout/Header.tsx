import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '../config/profile'
import { ThemeToggle } from '../theme/ThemeToggle'
import './layout.css'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-15% 0px -55% 0px' },
    )
    links.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    firstLink.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container header-inner">
        <a className="wordmark" href="#home">
          <span className="wordmark-symbol" aria-hidden="true">
            s<span>g</span>
          </span>
          <span>
            Sumit Gupta<span className="wordmark-dot">.</span>
          </span>
          <span className="sr-only">Back to top</span>
        </a>
        <nav
          id="primary-navigation"
          className={`primary-navigation ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {links.map(({ id, label }, index) => (
            <a
              ref={index === 0 ? firstLink : undefined}
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="resume-link" href={profile.resume} download onClick={() => setOpen(false)}>
            Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <button
            ref={toggle}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  )
}

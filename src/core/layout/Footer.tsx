import { ArrowUp } from 'lucide-react'

export function Footer() {
  return (
    <footer className="site-footer container">
      <a className="footer-name" href="#home">
        Sumit Gupta
      </a>
      <p>© {new Date().getFullYear()} · Thoughtfully built. Always evolving.</p>
      <a className="footer-top" href="#home">
        Back to top <ArrowUp size={13} aria-hidden="true" />
      </a>
    </footer>
  )
}

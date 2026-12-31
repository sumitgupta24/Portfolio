import type { ReactNode } from 'react'

type Props = { label: string; title: string; children?: ReactNode }

export function SectionHeading({ label, title, children }: Props) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-kicker">{label}</p>
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </div>
  )
}

import type { ReactNode } from 'react'
import { SECTIONS, type SectionId } from './sections'

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const index = SECTIONS.findIndex((s) => s.id === id)
  const { title } = SECTIONS[index]
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>
        <span className="section-number">{String(index + 1).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

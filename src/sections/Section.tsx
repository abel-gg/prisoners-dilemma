import type { ReactNode } from 'react'
import { sections } from '../content/es/page'
import { SECTION_IDS, type SectionId } from './sections'

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const number = SECTION_IDS.indexOf(id) + 1
  const { title, anchor } = sections[id]
  return (
    <section id={anchor} className="section" aria-labelledby={`${anchor}-title`}>
      <h2 id={`${anchor}-title`}>
        <span className="section-number">{String(number).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

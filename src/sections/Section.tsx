import type { ReactNode } from 'react'
import { useCopy } from '../i18n/LocaleProvider'
import { anchorOf, type SectionId } from './sections'

interface Props {
  id: SectionId
  children: ReactNode
  /** Colour band behind the section. */
  tone?: 'plain' | 'field' | 'ink'
}

/** A full-width band: heading in the left columns, content in the rest. */
export function Section({ id, children, tone = 'plain' }: Props) {
  const anchor = anchorOf(id)
  return (
    <section id={anchor} className={`band band-${tone}`} aria-labelledby={`${anchor}-title`}>
      <div className="band-inner">
        <h2 id={`${anchor}-title`} className="band-title">
          {useCopy().sections[id]}
        </h2>
        <div className="band-body">{children}</div>
      </div>
    </section>
  )
}

import type { ReactNode } from 'react'
import { useCopy } from '../i18n/LocaleProvider'
import { anchorOf, type SectionId } from './sections'

interface Props {
  id: SectionId
  children: ReactNode
  /** Companion shown beside the text on wide screens (an interactive, a figure). */
  aside?: ReactNode
  /** Colour band behind the section. */
  tone?: 'plain' | 'field' | 'ink'
}

/** A full-width band: title on top, then text and its companion side by side. */
export function Section({ id, children, aside, tone = 'plain' }: Props) {
  const anchor = anchorOf(id)
  return (
    <section id={anchor} className={`band band-${tone}`} aria-labelledby={`${anchor}-title`}>
      <div className="band-inner">
        <h2 id={`${anchor}-title`} className="band-title">
          {useCopy().sections[id]}
        </h2>
        <div className={`band-body${aside ? '' : ' no-aside'}`}>
          <div className="band-text">{children}</div>
          {aside && <div className="band-aside">{aside}</div>}
        </div>
      </div>
    </section>
  )
}

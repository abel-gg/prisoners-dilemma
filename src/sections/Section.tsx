import type { ReactNode } from 'react'
import { SourceNote } from '../components/SourceNote'
import type { Source } from '../data/historical'
import { useCopy } from '../i18n/LocaleProvider'
import { anchorOf, type SectionId } from './sections'

interface Props {
  id: SectionId
  children: ReactNode
  /** Companion shown beside the text on wide screens (an interactive, a figure). */
  aside?: ReactNode
  /** Full-width content below the text, for figures that need the whole band. */
  figure?: ReactNode
  tone?: 'plain' | 'field' | 'ink'
  /** Where the claims in the text come from, shown under it. */
  sources?: Source[]
}

export function Section({ id, children, aside, figure, tone = 'plain', sources }: Props) {
  const anchor = anchorOf(id)
  return (
    <section id={anchor} className={`band band-${tone}`} aria-labelledby={`${anchor}-title`}>
      <div className="band-inner">
        <h2 id={`${anchor}-title`} className="band-title">
          {useCopy().sections[id]}
        </h2>
        <div className={`band-body${aside ? '' : ' no-aside'}`}>
          <div className="band-text">
            {children}
            {sources && (
              <p className="band-sources">
                {sources.map((s) => (
                  <SourceNote key={s.short} source={s} />
                ))}
              </p>
            )}
          </div>
          {aside && <div className="band-aside">{aside}</div>}
        </div>
        {figure && <div className="band-figure">{figure}</div>}
      </div>
    </section>
  )
}

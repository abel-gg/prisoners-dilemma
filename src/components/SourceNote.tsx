import { useCopy } from '../i18n/LocaleProvider'
import type { Source } from '../data/historical'

interface Props {
  source: Source
  verified?: boolean
  prefix?: string
}

/** Short citation for a figure, flagged when it could not be verified. */
export function SourceNote({ source, verified = true, prefix }: Props) {
  const { sourceNote } = useCopy()
  return (
    <cite className="source">
      {prefix ?? sourceNote.prefix}:{' '}
      {source.url ? (
        <a href={source.url} title={source.full} target="_blank" rel="noreferrer">
          {source.short}
        </a>
      ) : (
        <span title={source.full}>{source.short}</span>
      )}
      {!verified && <span className="unverified"> · {sourceNote.unverified}</span>}
    </cite>
  )
}

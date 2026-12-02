import { useMemo } from 'react'
import { Inline } from '../components/Prose'
import { SOURCES, type Source } from '../data/historical'
import { deriveObservations } from '../engine/observations'
import { DEFAULT_PARAMS, runTournament } from '../engine/tournament'
import { useCopy } from '../i18n/LocaleProvider'
import { FIRST_TOURNAMENT } from '../strategies/registry'
import { Section } from './Section'

export function SourcesSection() {
  const copy = useCopy()
  const notes = copy.sources.notes
  // The note describes the 1980 setup, whatever the reader has changed above.
  const original = useMemo(() => runTournament(DEFAULT_PARAMS), [])
  const vs = deriveObservations(original).find((o) => o.kind === 'vsPublished')
  const reconstructed = FIRST_TOURNAMENT.filter((s) => s.meta.fidelity === 'reconstructed').map(
    (s) => copy.name(s.meta.id),
  )

  const items = [
    notes.reconstructions(copy.list(reconstructed)),
    vs?.kind === 'vsPublished'
      ? notes.reproduction(
          vs.titForTatRank,
          copy.name(original.ranking[0].id),
          vs.sameRankCount,
          vs.total,
        )
      : null,
    notes.seeds,
    notes.nice,
    notes.evolution,
    notes.hero,
    notes.scores,
    notes.lookAhead,
  ].filter((n): n is string => n !== null)

  const bibliography = (
    <>
      <h3 className="sources-title">{copy.sources.bibliography}</h3>
      <ul className="bibliography">
        {(Object.values(SOURCES) as Source[]).map((s) => (
          <li key={s.full}>
            {s.full}{' '}
            {s.url && (
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.url.replace(/^https?:\/\//, '')}
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  )

  return (
    <Section id="sources" aside={bibliography}>
      <h3 className="sources-title">{copy.sources.notesTitle}</h3>
      <ul className="notes">
        {items.map((n) => (
          <li key={n}>
            <Inline text={n} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

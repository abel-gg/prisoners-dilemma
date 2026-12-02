import { Prose } from '../components/Prose'
import { SourceNote } from '../components/SourceNote'
import { FIRST_TOURNAMENT_PUBLISHED, SOURCES } from '../data/historical'
import type { StrategyDef } from '../engine/types'
import { useCopy } from '../i18n/LocaleProvider'
import { EXTRAS, FIRST_TOURNAMENT } from '../strategies/registry'
import { Section } from './Section'

const MUTUAL_COOPERATION = 600
const published = new Map(FIRST_TOURNAMENT_PUBLISHED.map((e) => [e.id, e]))

function StrategyItem({ def }: { def: StrategyDef }) {
  const copy = useCopy()
  const text = copy.strategies[def.meta.id]
  const entry = published.get(def.meta.id)
  const reconstructed = def.meta.fidelity === 'reconstructed'
  return (
    <li className="strategy">
      <span
        className="strategy-rank"
        aria-label={entry ? `${copy.strategyList.rank} ${entry.rank}` : undefined}
      >
        {entry?.rank ?? '—'}
      </span>
      <div className="strategy-body">
        <div className="strategy-head">
          <h3>{text.name}</h3>
          <span className="strategy-author">{text.author}</span>
          {reconstructed && <span className="badge">{copy.strategyList.reconstructedBadge}</span>}
        </div>
        {entry && (
          <div className="strategy-score">
            <span className="score-track">
              <span
                className="score-bar"
                style={{ width: `${(entry.score / MUTUAL_COOPERATION) * 100}%` }}
              />
            </span>
            <span className="score-value">{copy.strategyList.points(entry.score)}</span>
          </div>
        )}
        <p className="strategy-rule">{text.rule}</p>
        {text.notes && (
          <details className="strategy-notes">
            <summary>{reconstructed ? copy.strategyList.assumptions : copy.details}</summary>
            <p>{text.notes}</p>
          </details>
        )}
      </div>
    </li>
  )
}

export function StrategiesSection() {
  const copy = useCopy()
  const reconstructed = FIRST_TOURNAMENT.filter((s) => s.meta.fidelity === 'reconstructed').length
  return (
    <Section
      id="strategies"
      figure={
        <>
          <p className="scale-note">
            {copy.strategyList.scaleLabel} · <SourceNote source={SOURCES.rapoport2015} />
          </p>
          <ol className="strategy-list">
            {FIRST_TOURNAMENT.map((def) => (
              <StrategyItem key={def.meta.id} def={def} />
            ))}
          </ol>
          <h3 className="extras-title">{copy.strategyList.extrasTitle}</h3>
          <p className="extras-intro">{copy.strategyList.extrasIntro}</p>
          <ul className="strategy-list strategy-list-extras">
            {EXTRAS.map((def) => (
              <StrategyItem key={def.meta.id} def={def} />
            ))}
          </ul>
        </>
      }
    >
      <Prose
        paragraphs={[...copy.strategyList.intro, copy.strategyList.reconstructed(reconstructed)]}
      />
    </Section>
  )
}

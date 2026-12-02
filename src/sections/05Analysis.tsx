import { Prose } from '../components/Prose'
import { duelRecord } from '../engine/duels'
import { deriveObservations } from '../engine/observations'
import { useCopy } from '../i18n/LocaleProvider'
import { MIN_STRATEGIES, useSimulation } from '../simulation/SimulationProvider'
import { SOURCES } from '../data/historical'
import { Section } from './Section'

const WOULD_HAVE_WON = ['tit-for-two-tats', 'revised-downing']

function LivePanel() {
  const copy = useCopy()
  const ui = copy.analysis.live
  const { result, run } = useSimulation()
  const top = result.ranking[0].score
  const hasExtras = WOULD_HAVE_WON.every((id) => result.ids.includes(id))
  const tft = result.ids.includes('tit-for-tat') ? duelRecord(result, 'tit-for-tat') : null
  const withoutExtras = result.ids.filter((id) => !WOULD_HAVE_WON.includes(id))
  const canRemove = withoutExtras.length >= MIN_STRATEGIES

  const toggleExtras = () =>
    run({
      strategyIds: hasExtras
        ? withoutExtras
        : [...result.ids, ...WOULD_HAVE_WON.filter((id) => !result.ids.includes(id))],
    })

  return (
    <div className="live">
      <h3>{ui.title}</h3>
      <ol className="nice-bars">
        {result.ranking.map((e) => {
          const nice = result.nice[result.ids.indexOf(e.id)]
          return (
            <li key={e.id}>
              <span className="nice-name">{copy.name(e.id)}</span>
              <span className="nice-track" aria-hidden="true">
                <span
                  className={`nice-fill ${nice ? 'is-nice' : 'is-mean'}`}
                  style={{ width: `${(e.score / top) * 100}%` }}
                />
              </span>
              <span className="visually-hidden">{nice ? ui.nice : ui.notNice}</span>
            </li>
          )
        })}
      </ol>
      <p className="legend">
        <span className="chip chip-C" aria-hidden="true" /> {ui.nice}
        <span className="chip chip-D" aria-hidden="true" /> {ui.notNice}
      </p>
      <ul className="observations">
        {tft && <li>{ui.record(copy.name('tit-for-tat'), tft.wins, tft.ties, tft.losses)}</li>}
        {deriveObservations(result).map((o) => (
          <li key={o.kind}>{copy.observation(o)}</li>
        ))}
      </ul>
      <button
        type="button"
        className="btn"
        onClick={toggleExtras}
        disabled={hasExtras && !canRemove}
      >
        {hasExtras ? ui.removeExtras : ui.addExtras}
      </button>
    </div>
  )
}

export function AnalysisSection() {
  return (
    <Section
      id="analysis"
      aside={<LivePanel />}
      sources={[SOURCES.axelrod1980a, SOURCES.axelrod1984, SOURCES.dawkins1989]}
    >
      <Prose paragraphs={useCopy().analysis.paragraphs} />
    </Section>
  )
}

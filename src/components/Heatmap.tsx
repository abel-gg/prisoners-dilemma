import type { CSSProperties } from 'react'
import { useCopy } from '../i18n/LocaleProvider'
import { useSimulation } from '../simulation/SimulationProvider'

const LOW = 300
const HIGH = 450
/** Above this the blue is dark enough to need light text. */
const STRONG = 540

/** Red below LOW, blue above HIGH, neutral in between; stronger the further out. */
function cellStyle(score: number): CSSProperties {
  if (score >= HIGH) {
    const t = Math.min(1, (score - HIGH) / (600 - HIGH))
    return { background: `color-mix(in oklab, var(--coop) ${45 + t * 55}%, var(--field))` }
  }
  if (score <= LOW) {
    const t = Math.min(1, (LOW - score) / (LOW - 100))
    return { background: `color-mix(in oklab, var(--defect) ${45 + t * 55}%, var(--field))` }
  }
  return { background: 'var(--field)' }
}

interface Props {
  selected: [string, string]
  onSelect(a: string, b: string): void
}

export function Heatmap({ selected, onSelect }: Props) {
  const copy = useCopy()
  const ui = copy.simulation.heatmap
  const { result } = useSimulation()
  const order = result.ranking.map((e) => e.id)
  const at = (a: string, b: string) => result.matrix[result.ids.indexOf(a)][result.ids.indexOf(b)]
  return (
    <figure className="heatmap">
      <div className="heatmap-scroll">
        <table className="heatmap-table">
          <caption>{ui.title}</caption>
          <thead>
            <tr>
              <td />
              {order.map((id, j) => (
                <th key={id} scope="col" title={copy.name(id)}>
                  {j + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {order.map((a, i) => (
              <tr key={a}>
                <th scope="row">
                  <span className="heatmap-index">{i + 1}</span> {copy.name(a)}
                </th>
                {order.map((b) => {
                  const score = at(a, b)
                  const active = selected[0] === a && selected[1] === b
                  const label = ui.cellLabel(copy.name(a), copy.name(b), copy.number(score))
                  return (
                    <td key={b}>
                      <button
                        type="button"
                        className={`heat-cell${score >= STRONG ? ' is-strong' : ''}${active ? ' is-active' : ''}`}
                        style={cellStyle(score)}
                        aria-label={label}
                        aria-pressed={active}
                        title={label}
                        onClick={() => onSelect(a, b)}
                      >
                        {Math.round(score)}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>{ui.caption}</figcaption>
    </figure>
  )
}

import { useId, useRef, type CSSProperties, type KeyboardEvent } from 'react'
import { useCopy } from '../i18n/LocaleProvider'
import { heatColor } from './heatColor'
import { useSimulation } from '../simulation/SimulationProvider'

function cellStyle(score: number, rounds: number): CSSProperties {
  const { hue, mix } = heatColor(score, rounds)
  if (hue === 'none') return { background: 'var(--field)' }
  return { background: `color-mix(in oklab, var(--${hue}) ${mix}%, var(--field))` }
}

interface Props {
  selected: [string, string]
  onSelect(a: string, b: string): void
}

export function Heatmap({ selected, onSelect }: Props) {
  const copy = useCopy()
  const ui = copy.simulation.heatmap
  const titleId = useId()
  const { result } = useSimulation()
  const order = result.ranking.map((e) => e.id)
  const at = (a: string, b: string) => result.matrix[result.ids.indexOf(a)][result.ids.indexOf(b)]
  const cells = useRef(new Map<string, HTMLButtonElement>())
  const key = (a: string, b: string) => `${a}|${b}`

  // Roving focus: the map is one tab stop and the arrow keys move between cells.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number, j: number) => {
    const last = order.length - 1
    const moves: Record<string, [number, number]> = {
      ArrowRight: [i, Math.min(last, j + 1)],
      ArrowLeft: [i, Math.max(0, j - 1)],
      ArrowDown: [Math.min(last, i + 1), j],
      ArrowUp: [Math.max(0, i - 1), j],
      Home: [i, 0],
      End: [i, last],
    }
    const target = moves[e.key]
    if (!target) return
    e.preventDefault()
    const [a, b] = [order[target[0]], order[target[1]]]
    onSelect(a, b)
    cells.current.get(key(a, b))?.focus()
  }
  return (
    <figure className="heatmap">
      {/* Outside the scrolling box, so the title stays put when the cells scroll sideways. */}
      <p className="heatmap-title" id={titleId}>
        {ui.title}
      </p>
      <div className="heatmap-scroll">
        <table className="heatmap-table" aria-labelledby={titleId}>
          <thead>
            <tr>
              <td className="heatmap-corner" />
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
                  <span className="heatmap-label">
                    <span className="heatmap-index">{i + 1}</span> {copy.name(a)}
                  </span>
                </th>
                {order.map((b, j) => {
                  const score = at(a, b)
                  const active = selected[0] === a && selected[1] === b
                  const label = ui.cellLabel(copy.name(a), copy.name(b), copy.number(score))
                  return (
                    <td key={b}>
                      <button
                        ref={(el) => {
                          if (el) cells.current.set(key(a, b), el)
                          else cells.current.delete(key(a, b))
                        }}
                        type="button"
                        tabIndex={active ? 0 : -1}
                        onKeyDown={(e) => onKeyDown(e, i, j)}
                        className={`heat-cell${heatColor(score, result.params.rounds).lightText ? ' is-strong' : ''}${active ? ' is-active' : ''}`}
                        style={cellStyle(score, result.params.rounds)}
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

import { useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { extinctionGeneration, runEcology } from '../engine/ecology'
import { useCopy } from '../i18n/LocaleProvider'
import { useSimulation } from '../simulation/SimulationProvider'

const GENERATIONS = 1000
const EXTINCT = 1e-6
const W = 1000
const H = 400
const KEYBOARD_STOPS = 80
const PATH_POINTS = 200

// Log scale: the extinctions happen in the first few dozen generations and would vanish on a linear axis.
const xRatio = (g: number, total = GENERATIONS) => Math.log10(g + 1) / Math.log10(total + 1)

export function generationFromPointer(x: number, width: number, total: number): number {
  if (width <= 0) return 0
  const ratio = Math.min(1, Math.max(0, x / width))
  return Math.round(10 ** (ratio * Math.log10(total + 1)) - 1)
}

/** Generations evenly spaced on the log axis, for keyboard steps. */
export function logStops(total: number, count = KEYBOARD_STOPS): number[] {
  const stops = new Set<number>()
  for (let k = 0; k < count; k++) {
    stops.add(Math.round(10 ** ((k / (count - 1)) * Math.log10(total + 1)) - 1))
  }
  return [...stops].sort((a, b) => a - b)
}

/** Rounds the axis maximum up to a whole step so the gridlines land on round shares. */
function axisStep(max: number) {
  return max > 0.3 ? 0.1 : 0.05
}

export function EcologyChart() {
  const copy = useCopy()
  const ui = copy.evolution.chart
  const { result } = useSimulation()
  const eco = useMemo(() => runEcology(result.matrix, result.ids, GENERATIONS), [result])
  const stops = useMemo(() => logStops(GENERATIONS), [])
  const pathStops = useMemo(() => logStops(GENERATIONS, PATH_POINTS), [])
  const [active, setActive] = useState<number | null>(null)
  const [focus, setFocus] = useState<string | null>(null)

  const peak = Math.max(...eco.generations.flat())
  const step = axisStep(peak)
  const yMax = Math.ceil(peak / step) * step
  const yTicks = Array.from({ length: Math.round(yMax / step) + 1 }, (_, k) => k * step)
  const x = (g: number) => xRatio(g) * W
  const y = (p: number) => H - (p / yMax) * H

  const series = result.ids
    .map((id, i) => {
      const shares = eco.generations.map((g) => g[i])
      return {
        id,
        shares,
        nice: result.nice[i],
        final: shares[GENERATIONS],
        extinctAt: extinctionGeneration(shares, EXTINCT),
        // Evenly spaced on the log axis, so the early generations keep their detail.
        path: pathStops
          .map((g, k) => `${k === 0 ? 'M' : 'L'}${x(g).toFixed(1)},${y(shares[g]).toFixed(1)}`)
          .join(''),
      }
    })
    .sort((a, b) => b.final - a.final)
  const leaders = new Set(series.slice(0, 2).map((s) => s.id))

  const share = (p: number) => `${copy.fixed(p * 100)} %`
  const snapshot =
    active === null
      ? null
      : (() => {
          const alive = series
            .filter((s) => s.shares[active] >= EXTINCT)
            .sort((a, b) => b.shares[active] - a.shares[active])
          return {
            title: ui.generation(active),
            alive,
            extinct: series.length - alive.length,
          }
        })()

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    setActive(generationFromPointer(e.clientX - box.left, box.width, GENERATIONS))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const index = (g: number | null) => (g === null ? -1 : stops.findIndex((s) => s >= g))
    const moves: Record<string, (g: number | null) => number | null> = {
      ArrowRight: (g) => stops[Math.min(stops.length - 1, index(g) + 1)],
      ArrowLeft: (g) => (g === null ? GENERATIONS : stops[Math.max(0, index(g) - 1)]),
      Home: () => 0,
      End: () => GENERATIONS,
      Escape: () => null,
    }
    const next = moves[e.key]
    if (!next) return
    e.preventDefault()
    setActive(next)
  }

  const cursorLeft = active === null ? 0 : xRatio(active) * 100

  return (
    <figure className="eco">
      <figcaption className="eco-head">
        <span className="eco-title">{ui.title}</span>
        <span className="badge">{ui.extensionNote}</span>
      </figcaption>
      <div className="eco-body">
        <div className="eco-plot">
          <div className="eco-y" aria-hidden="true">
            {yTicks.map((t) => (
              <span key={t} style={{ bottom: `${(t / yMax) * 100}%` }}>
                {`${copy.number(t * 100, 0)} %`}
              </span>
            ))}
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className={focus ? 'has-focus' : undefined}
          >
            {yTicks.map((t) => (
              <line key={t} className="eco-grid" x1={0} x2={W} y1={y(t)} y2={y(t)} />
            ))}
            {series
              .slice()
              .reverse()
              .map((s) => (
                <path
                  key={s.id}
                  className={`eco-line ${s.nice ? 'is-nice' : 'is-mean'}${leaders.has(s.id) ? ' is-leader' : ''}${focus === s.id ? ' is-focus' : ''}`}
                  d={s.path}
                />
              ))}
          </svg>
          <div
            className="eco-track"
            role="group"
            tabIndex={0}
            aria-label={`${ui.title}. ${ui.hint}`}
            onPointerMove={onPointerMove}
            onPointerLeave={() => setActive(null)}
            onMouseDown={(e) => e.preventDefault()}
            onKeyDown={onKeyDown}
            onBlur={() => setActive(null)}
          >
            {snapshot && active !== null && (
              <>
                <div className="eco-cursor" style={{ left: `${cursorLeft}%` }} />
                {snapshot.alive.map((s) => (
                  <span
                    key={s.id}
                    className={`eco-dot ${s.nice ? 'is-nice' : 'is-mean'}`}
                    style={{
                      left: `${cursorLeft}%`,
                      top: `${(1 - s.shares[active] / yMax) * 100}%`,
                    }}
                  />
                ))}
                <div
                  className={`tape-tip eco-tip${cursorLeft > 55 ? ' is-left' : ''}`}
                  style={{ left: `${cursorLeft}%` }}
                  aria-hidden="true"
                >
                  <strong>{snapshot.title}</strong>
                  {snapshot.alive.map((s) => (
                    <span key={s.id} className="eco-tip-row">
                      <span className={`chip ${s.nice ? 'chip-C' : 'chip-D'}`} />
                      {copy.name(s.id)}: {share(s.shares[active])}
                    </span>
                  ))}
                  {snapshot.extinct > 0 && (
                    <span className="eco-tip-extinct">{ui.extinctCount(snapshot.extinct)}</span>
                  )}
                </div>
              </>
            )}
          </div>
          <div className="eco-x" aria-hidden="true">
            {[0, 10, 100, 1000].map((g) => (
              <span key={g} style={{ left: `${xRatio(g) * 100}%` }}>
                {g}
              </span>
            ))}
            <span className="eco-x-label">{ui.x}</span>
          </div>
          <div className="visually-hidden" role="status">
            {snapshot
              ? [
                  snapshot.title,
                  ...snapshot.alive.map((s) => `${copy.name(s.id)}: ${share(s.shares[active!])}`),
                  snapshot.extinct > 0 ? ui.extinctCount(snapshot.extinct) : '',
                ]
                  .filter(Boolean)
                  .join('. ')
              : ''}
          </div>
        </div>
        <table className="data-table eco-table">
          <caption>
            {ui.final} · {ui.generations(GENERATIONS)}
          </caption>
          <tbody onMouseLeave={() => setFocus(null)}>
            {series.map((s) => (
              <tr
                key={s.id}
                className={`${leaders.has(s.id) ? 'is-leader' : ''}${focus === s.id ? ' is-focus' : ''}`}
                onMouseEnter={() => setFocus(s.id)}
              >
                <th scope="row">
                  <span className={`chip ${s.nice ? 'chip-C' : 'chip-D'}`} aria-hidden="true" />{' '}
                  {copy.name(s.id)}
                </th>
                <td className="num">
                  {s.extinctAt !== null ? ui.extinct(s.extinctAt) : share(s.final)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

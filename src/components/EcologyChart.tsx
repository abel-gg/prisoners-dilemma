import { useMemo } from 'react'
import { runEcology } from '../engine/ecology'
import { useCopy } from '../i18n/LocaleProvider'
import { useSimulation } from '../simulation/SimulationProvider'

const GENERATIONS = 1000
const EXTINCT = 1e-6
const W = 1000
const H = 400

/** Rounds the axis maximum up to a whole step so the gridlines land on round shares. */
function niceMax(x: number) {
  const step = x > 0.3 ? 0.1 : 0.05
  return Math.ceil(x / step) * step
}

export function EcologyChart() {
  const copy = useCopy()
  const ui = copy.evolution.chart
  const { result } = useSimulation()
  const eco = useMemo(() => runEcology(result.matrix, result.ids, GENERATIONS), [result])

  const peak = Math.max(...eco.generations.flat())
  const yMax = niceMax(peak)
  // Log scale: the extinctions happen in the first few dozen generations and would vanish on a linear axis.
  const xRatio = (g: number) => Math.log10(g + 1) / Math.log10(GENERATIONS + 1)
  const x = (g: number) => xRatio(g) * W
  const y = (p: number) => H - (p / yMax) * H
  const yTicks = Array.from({ length: Math.round(yMax / (yMax > 0.3 ? 0.1 : 0.05)) + 1 }, (_, k) =>
    Math.min(yMax, k * (yMax > 0.3 ? 0.1 : 0.05)),
  )

  const series = result.ids
    .map((id, i) => {
      const shares = eco.generations.map((g) => g[i])
      const extinctAt = shares.findIndex((p) => p < EXTINCT)
      const path = shares
        .map((p, g) => `${g === 0 ? 'M' : 'L'}${x(g).toFixed(1)},${y(p).toFixed(1)}`)
        .join('')
      return { id, nice: result.nice[i], final: shares[GENERATIONS], extinctAt, path }
    })
    .sort((a, b) => b.final - a.final)
  const leaders = new Set(series.slice(0, 2).map((s) => s.id))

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
                {copy.number(t * 100, 0)} %
              </span>
            ))}
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={ui.title}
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
                  className={`eco-line ${s.nice ? 'is-nice' : 'is-mean'}${leaders.has(s.id) ? ' is-leader' : ''}`}
                  d={s.path}
                  pathLength={1}
                />
              ))}
          </svg>
          <div className="eco-x" aria-hidden="true">
            {[0, 10, 100, 1000].map((g) => (
              <span key={g} style={{ left: `${xRatio(g) * 100}%` }}>
                {g}
              </span>
            ))}
            <span className="eco-x-label">{ui.x}</span>
          </div>
        </div>
        <table className="data-table eco-table">
          <caption>
            {ui.final} · {ui.generations(GENERATIONS)}
          </caption>
          <tbody>
            {series.map((s) => (
              <tr key={s.id} className={leaders.has(s.id) ? 'is-leader' : undefined}>
                <th scope="row">
                  <span className={`chip ${s.nice ? 'chip-C' : 'chip-D'}`} aria-hidden="true" />{' '}
                  {copy.name(s.id)}
                </th>
                <td className="num">
                  {s.extinctAt >= 0 ? ui.extinct(s.extinctAt) : `${copy.fixed(s.final * 100)} %`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

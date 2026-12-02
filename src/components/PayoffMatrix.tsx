import { dilemma } from '../content/es/dilemma'
import { AXELROD_PAYOFFS, score } from '../engine/payoffs'
import type { Action } from '../engine/types'

const MOVES: Action[] = ['C', 'D']
const SYMBOL: Record<string, string> = { CC: 'R', CD: 'S', DC: 'T', DD: 'P' }

interface Props {
  /** Cell to highlight: [your move, opponent's move]. */
  highlight?: [Action, Action]
  /** Hide the caption when the matrix is repeated next to the game. */
  compact?: boolean
}

export function PayoffMatrix({ highlight, compact = false }: Props) {
  const copy = dilemma.matrix
  const label = (m: Action) => (m === 'C' ? copy.cooperate : copy.defect)
  return (
    <figure className={`payoff-figure${compact ? ' is-compact' : ''}`}>
      <table className="payoff-matrix">
        <thead>
          <tr>
            <td className="corner" />
            <th scope="col" colSpan={2} className="axis">
              {copy.opponent}
            </th>
          </tr>
          <tr>
            <th scope="col" className="axis">
              {copy.you}
            </th>
            {MOVES.map((m) => (
              <th scope="col" key={m}>
                {label(m)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOVES.map((mine) => (
            <tr key={mine}>
              <th scope="row">{label(mine)}</th>
              {MOVES.map((theirs) => {
                const [a, b] = score(mine, theirs, AXELROD_PAYOFFS)
                const symbol = SYMBOL[mine + theirs]
                const active = highlight?.[0] === mine && highlight?.[1] === theirs
                return (
                  <td
                    key={theirs}
                    className={`cell cell-${mine}${theirs}${active ? ' is-active' : ''}`}
                    aria-label={copy.cellLabel(label(mine), label(theirs), a, b, symbol)}
                  >
                    <span className="payoff num">
                      {a}, {b}
                    </span>
                    <span className="symbol">{symbol}</span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {!compact && <figcaption>{copy.caption}</figcaption>}
    </figure>
  )
}

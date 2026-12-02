import { useCopy } from '../i18n/LocaleProvider'
import { score } from '../engine/payoffs'
import type { Action } from '../engine/types'

const CELLS: [Action, Action][] = [
  ['C', 'C'],
  ['C', 'D'],
  ['D', 'C'],
  ['D', 'D'],
]
const SYMBOL = { CC: 'R', CD: 'S', DC: 'T', DD: 'P' } as const

interface Props {
  /** Cell to highlight: [your move, opponent's move]. */
  highlight?: [Action, Action]
  size?: 'poster' | 'small'
}

/** The 2×2 payoff matrix drawn as four colour fields. */
export function PayoffMatrix({ highlight, size = 'poster' }: Props) {
  const copy = useCopy().matrix
  return (
    <div className={`matrix matrix-${size}`} role="list">
      {CELLS.map(([mine, theirs]) => {
        const key = `${mine}${theirs}` as keyof typeof SYMBOL
        const [a, b] = score(mine, theirs)
        const active = highlight && highlight[0] === mine && highlight[1] === theirs
        return (
          <div
            key={key}
            role="listitem"
            className={`q q-${key}${active ? ' is-active' : ''}`}
            aria-label={copy.cellLabel(copy.quadrants[key], a, b)}
          >
            <span className="q-symbol" aria-hidden="true">
              {SYMBOL[key]}
            </span>
            <span className="q-score" aria-hidden="true">
              {a}
              <span className="q-dot">·</span>
              {b}
            </span>
            <span className="q-label" aria-hidden="true">
              {copy.quadrants[key]}
            </span>
          </div>
        )
      })}
    </div>
  )
}

import type { Action } from '../engine/types'

interface Row {
  label: string
  moves: readonly Action[]
  /** Test hook for the individual marks. */
  testId?: string
}

interface Props {
  rows: [Row, Row]
  /** Fixed number of slots, so a growing game fills the tape from the left. */
  slots?: number
  ariaLabel: string
}

/** A match drawn as two strips of stripes, one per move: blue cooperates, red defects. */
export function DuelTape({ rows, slots, ariaLabel }: Props) {
  const width = slots ?? Math.max(...rows.map((r) => r.moves.length))
  return (
    <div className="tape" role="img" aria-label={ariaLabel}>
      {rows.map((row) => (
        <div className="tape-row" key={row.label}>
          <span className="tape-label">{row.label}</span>
          <span className="tape-strip" style={{ gridTemplateColumns: `repeat(${width}, 1fr)` }}>
            {row.moves.map((m, i) => (
              <i key={i} className={`stripe stripe-${m}`} data-move={m} data-testid={row.testId} />
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}

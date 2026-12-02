import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { score } from '../engine/payoffs'
import type { Action } from '../engine/types'
import { useCopy } from '../i18n/LocaleProvider'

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
  /** Number of the first move shown (when the tape scrolls with a long game). */
  firstMove?: number
  ariaLabel: string
}

/** Maps a pointer position along the strip to a move slot. */
export function indexFromPointer(x: number, width: number, slots: number): number {
  if (width <= 0) return 0
  return Math.min(slots - 1, Math.max(0, Math.floor((x / width) * slots)))
}

/** Axis marks: first and last move, plus every 50th in long matches. */
function ticksFor(count: number, firstMove: number): number[] {
  const marks = new Set([0, count - 1])
  if (count >= 100) for (let i = 49; i < count - 1; i += 50) marks.add(i)
  return [...marks]
    .filter((i) => i >= 0)
    .sort((a, b) => a - b)
    .map((i) => i + firstMove)
}

/** A match drawn as two strips of stripes, one per move: blue cooperates, red defects. */
export function DuelTape({ rows, slots, firstMove = 1, ariaLabel }: Props) {
  const copy = useCopy().tape
  const count = rows[0].moves.length
  const width = slots ?? count
  const [active, setActive] = useState<number | null>(null)

  const [a, b] = rows
  let totalA = 0
  let totalB = 0
  const points = a.moves.map((m, i) => {
    const [pa, pb] = score(m, b.moves[i])
    totalA += pa
    totalB += pb
    return { pa, pb, totalA, totalB }
  })

  const describe = (i: number) => {
    const p = points[i]
    const verb = (m: Action) => (m === 'C' ? copy.cooperates : copy.defects)
    return {
      title: `${copy.move} ${firstMove + i}`,
      lines: [
        `${a.label}: ${verb(a.moves[i])}`,
        `${b.label}: ${verb(b.moves[i])}`,
        `${copy.points}: ${p.pa} · ${p.pb}`,
        `${copy.total}: ${p.totalA} · ${p.totalB}`,
      ],
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const i = indexFromPointer(e.clientX - box.left, box.width, width)
    setActive(i < count ? i : null)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (count === 0) return
    const last = count - 1
    const moves: Record<string, (current: number | null) => number | null> = {
      ArrowRight: (c) => (c === null ? 0 : Math.min(last, c + 1)),
      ArrowLeft: (c) => (c === null ? last : Math.max(0, c - 1)),
      Home: () => 0,
      End: () => last,
      Escape: () => null,
    }
    const next = moves[e.key]
    if (!next) return
    e.preventDefault()
    setActive(next)
  }

  const info = active !== null ? describe(active) : null
  const pos = (i: number) => `${((i + 0.5) / width) * 100}%`
  const edge =
    active === null
      ? ''
      : active < width * 0.15
        ? ' is-start'
        : active > width * 0.85
          ? ' is-end'
          : ''

  return (
    <div className="tape" style={{ '--slots': width } as CSSProperties}>
      <div className="tape-labels" aria-hidden="true">
        <span>{a.label}</span>
        <span>{b.label}</span>
        <span className="tape-axis-label">{copy.move}</span>
      </div>
      <div
        className="tape-track"
        role="group"
        aria-label={`${ariaLabel}. ${copy.hint}`}
        tabIndex={0}
        onPointerMove={onPointerMove}
        // The tape is inspected by hovering; a click must not focus or select it.
        onMouseDown={(e) => e.preventDefault()}
        onPointerLeave={() => setActive(null)}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
      >
        {rows.map((row) => (
          <div className="tape-strip" key={row.label}>
            {row.moves.map((m, i) => (
              <i key={i} className={`stripe stripe-${m}`} data-move={m} data-testid={row.testId} />
            ))}
          </div>
        ))}
        <div className="tape-axis" aria-hidden="true">
          {ticksFor(count, firstMove).map((move, k, all) => {
            const i = move - firstMove
            const align = k === 0 ? 'start' : k === all.length - 1 ? 'end' : 'middle'
            return (
              <span key={move} className={`tick tick-${align}`} style={{ left: pos(i) }}>
                {move}
              </span>
            )
          })}
        </div>
        {info && active !== null && (
          <>
            <div className="tape-cursor" style={{ left: pos(active) }} aria-hidden="true" />
            <div className={`tape-tip${edge}`} style={{ left: pos(active) }} aria-hidden="true">
              <strong>{info.title}</strong>
              {info.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="visually-hidden" role="status">
        {info ? [info.title, ...info.lines].join('. ') : ''}
      </div>
    </div>
  )
}

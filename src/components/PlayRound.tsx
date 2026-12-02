import { useMemo, useState } from 'react'
import { AXELROD_PAYOFFS, score } from '../engine/payoffs'
import { createRng, deriveSeed } from '../engine/rng'
import type { Action } from '../engine/types'
import { useCopy } from '../i18n/LocaleProvider'
import { getStrategy } from '../strategies/registry'
import { DuelTape } from './DuelTape'
import { PayoffMatrix } from './PayoffMatrix'

/** None of the offered opponents reads the match length; it only has to exceed any real game. */
const OPEN_ENDED_LENGTH = 10_000
/** Tape slots before it starts scrolling with the game. */
const TAPE_SLOTS = 30

export function PlayRound() {
  const copy = useCopy()
  const ui = copy.play
  const [opponentId, setOpponentId] = useState<string>(ui.opponents[0])
  const [game, setGame] = useState(0)
  const [yours, setYours] = useState<Action[]>([])
  const [theirs, setTheirs] = useState<Action[]>([])
  const [finished, setFinished] = useState(false)

  // A fresh opponent instance and generator for every game.
  const opponent = useMemo(
    () => ({
      player: getStrategy(opponentId).create(),
      rng: createRng(deriveSeed('play', opponentId, game)),
    }),
    [opponentId, game],
  )

  const reset = (id = opponentId) => {
    setOpponentId(id)
    setGame((g) => g + 1)
    setYours([])
    setTheirs([])
    setFinished(false)
  }

  const play = (move: Action) => {
    const reply = opponent.player.decide({
      own: theirs,
      opp: yours,
      matchLength: OPEN_ENDED_LENGTH,
      rng: opponent.rng,
      payoffs: AXELROD_PAYOFFS,
    })
    setYours([...yours, move])
    setTheirs([...theirs, reply])
  }

  let you = 0
  let them = 0
  yours.forEach((m, i) => {
    const [a, b] = score(m, theirs[i])
    you += a
    them += b
  })
  const last = yours.length > 0 ? ([yours.at(-1)!, theirs.at(-1)!] as [Action, Action]) : undefined
  const visible = Math.max(0, yours.length - TAPE_SLOTS)

  return (
    <div className="play">
      <h3 className="play-title">{ui.title}</h3>
      <p className="play-intro">{ui.intro}</p>

      <label className="field">
        <span className="field-label">{ui.opponentLabel}</span>
        <select className="control" value={opponentId} onChange={(e) => reset(e.target.value)}>
          {ui.opponents.map((id) => (
            <option key={id} value={id}>
              {copy.name(id)}
            </option>
          ))}
        </select>
      </label>

      <div className="play-moves">
        <button className="btn btn-move" onClick={() => play('C')} disabled={finished}>
          <span className="chip chip-C" aria-hidden="true" />
          {ui.cooperate}
        </button>
        <button className="btn btn-move" onClick={() => play('D')} disabled={finished}>
          <span className="chip chip-D" aria-hidden="true" />
          {ui.defect}
        </button>
      </div>

      <div className="play-status">
        <dl className="play-score">
          <div>
            <dt>{ui.you}</dt>
            <dd data-testid="score-you">{you}</dd>
          </div>
          <div>
            <dt>{copy.name(opponentId)}</dt>
            <dd data-testid="score-opponent">{them}</dd>
          </div>
          <div>
            <dt>{ui.round}</dt>
            <dd>{yours.length}</dd>
          </div>
        </dl>
        <PayoffMatrix size="small" highlight={last} pulseKey={yours.length} />
      </div>

      <div className="play-tape">
        {yours.length === 0 ? (
          <p className="play-empty">{ui.empty}</p>
        ) : (
          <DuelTape
            ariaLabel={ui.historyLabel}
            slots={TAPE_SLOTS}
            firstMove={visible + 1}
            rows={[
              { label: ui.you, moves: yours.slice(visible) },
              {
                label: copy.name(opponentId),
                moves: theirs.slice(visible),
                testId: 'opponent-move',
              },
            ]}
          />
        )}
      </div>

      <div className="play-footer">
        {finished ? (
          <button className="btn btn-quiet" onClick={() => reset()}>
            {ui.restart}
          </button>
        ) : (
          <button
            className="btn btn-quiet"
            onClick={() => setFinished(true)}
            disabled={yours.length === 0}
          >
            {ui.finish}
          </button>
        )}
        {finished && (
          <p className="play-summary" role="status">
            {ui.summary(yours.length, you, them, yours.length * AXELROD_PAYOFFS.R)}
          </p>
        )}
      </div>
    </div>
  )
}

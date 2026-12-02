import { useMemo, useState } from 'react'
import { dilemma } from '../content/es/dilemma'
import { strategyName } from '../content/es/format'
import { AXELROD_PAYOFFS, score } from '../engine/payoffs'
import { createRng, deriveSeed } from '../engine/rng'
import type { Action } from '../engine/types'
import { getStrategy } from '../strategies/registry'
import { PayoffMatrix } from './PayoffMatrix'

/** None of the offered opponents reads the match length; it only has to exceed any real game. */
const OPEN_ENDED_LENGTH = 10_000

const ui = dilemma.play

export function PlayRound() {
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

  return (
    <div className="play wide">
      <h3>{ui.title}</h3>
      <p>{ui.intro}</p>

      <div className="play-controls">
        <label>
          {ui.opponentLabel}{' '}
          <select value={opponentId} onChange={(e) => reset(e.target.value)}>
            {ui.opponents.map((id) => (
              <option key={id} value={id}>
                {strategyName(id)}
              </option>
            ))}
          </select>
        </label>
        <div className="play-buttons">
          <button className="btn-coop" onClick={() => play('C')} disabled={finished}>
            {ui.cooperate}
          </button>
          <button className="btn-defect" onClick={() => play('D')} disabled={finished}>
            {ui.defect}
          </button>
          {finished ? (
            <button onClick={() => reset()}>{ui.restart}</button>
          ) : (
            <button onClick={() => setFinished(true)} disabled={yours.length === 0}>
              {ui.finish}
            </button>
          )}
        </div>
      </div>

      <div className="play-board">
        <PayoffMatrix highlight={last} compact />
        <div className="play-state">
          <dl className="play-score" data-testid="play-score">
            <div>
              <dt>{ui.you}</dt>
              <dd className="num" data-testid="score-you">
                {you}
              </dd>
            </div>
            <div>
              <dt>{strategyName(opponentId)}</dt>
              <dd className="num" data-testid="score-opponent">
                {them}
              </dd>
            </div>
            <div>
              <dt>{ui.round}</dt>
              <dd className="num">{yours.length}</dd>
            </div>
          </dl>

          {yours.length === 0 ? (
            <p className="placeholder">{ui.empty}</p>
          ) : (
            <table className="move-strip" aria-label={ui.historyCaption}>
              <tbody>
                <tr>
                  <th scope="row">{ui.you}</th>
                  {yours.map((m, i) => (
                    <td key={i}>
                      <span className={`move move-${m}`}>{m}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">{ui.opponent}</th>
                  {theirs.map((m, i) => (
                    <td key={i}>
                      <span className={`move move-${m}`} data-testid="history-opponent-move">
                        {m}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}

          {finished && (
            <p className="play-summary" role="status">
              {ui.summary(yours.length, you, them, yours.length * AXELROD_PAYOFFS.R)}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

import { AXELROD_PAYOFFS, score, type Payoffs } from './payoffs'
import { createRng } from './rng'
import type { Action, StrategyDef } from './types'

export interface MatchResult {
  movesA: Action[]
  movesB: Action[]
  scoreA: number
  scoreB: number
}

export interface MatchOptions {
  rounds: number
  seedA: number
  seedB: number
  payoffs?: Payoffs
}

/** Juega una partida completa entre dos estrategias; cada una con su propio generador. */
export function playMatch(a: StrategyDef, b: StrategyDef, opts: MatchOptions): MatchResult {
  const payoffs = opts.payoffs ?? AXELROD_PAYOFFS
  const playerA = a.create()
  const playerB = b.create()
  const rngA = createRng(opts.seedA)
  const rngB = createRng(opts.seedB)
  const movesA: Action[] = []
  const movesB: Action[] = []
  let scoreA = 0
  let scoreB = 0

  for (let t = 0; t < opts.rounds; t++) {
    const moveA = playerA.decide({
      own: movesA,
      opp: movesB,
      matchLength: opts.rounds,
      rng: rngA,
      payoffs,
    })
    const moveB = playerB.decide({
      own: movesB,
      opp: movesA,
      matchLength: opts.rounds,
      rng: rngB,
      payoffs,
    })
    movesA.push(moveA)
    movesB.push(moveB)
    const [sa, sb] = score(moveA, moveB, payoffs)
    scoreA += sa
    scoreB += sb
  }

  return { movesA, movesB, scoreA, scoreB }
}

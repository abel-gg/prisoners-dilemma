import type { Payoffs } from './payoffs'
import type { Rng } from './rng'

/** C = cooperate, D = defect. */
export type Action = 'C' | 'D'

/** What a strategy can see when choosing its move. */
export interface MatchView {
  /** My previous moves (index 0 = move 1). */
  own: readonly Action[]
  /** The opponent's previous moves. */
  opp: readonly Action[]
  /** Match length, known to the strategies (as in the 1980 tournament). */
  matchLength: number
  /** This player's own random generator. */
  rng: Rng
  payoffs: Payoffs
}

/** A strategy in play. It may keep internal state for the duration of a match. */
export interface Strategy {
  decide(view: MatchView): Action
}

/** documented: rule fully described in the sources. reconstructed: assumptions were needed. */
export type Fidelity = 'documented' | 'reconstructed'

export interface StrategyMeta {
  id: string
  fidelity: Fidelity
  /** first: entered Axelrod's first tournament. extra: added for comparison. */
  tournament: 'first' | 'extra'
}

export interface StrategyDef {
  meta: StrategyMeta
  /** Creates an instance with fresh state for each match. */
  create(): Strategy
}

import type { Payoffs } from './payoffs'
import type { Rng } from './rng'

/** C = cooperate, D = defect. */
export type Action = 'C' | 'D'

export interface MatchView {
  /** Index 0 is move 1. */
  own: readonly Action[]
  opp: readonly Action[]
  /** Match length, known to the strategies (as in the 1980 tournament). */
  matchLength: number
  rng: Rng
  payoffs: Payoffs
}

export interface Strategy {
  decide(view: MatchView): Action
}

/** documented: rule fully described in the sources. reconstructed: assumptions were needed. */
export type Fidelity = 'documented' | 'reconstructed'

export interface StrategyMeta {
  id: string
  fidelity: Fidelity
  tournament: 'first' | 'extra'
}

export interface StrategyDef {
  meta: StrategyMeta
  /** Creates an instance with fresh state for each match. */
  create(): Strategy
}

import type { Payoffs } from './payoffs'
import type { Rng } from './rng'

/** C = cooperar, D = traicionar (defect). */
export type Action = 'C' | 'D'

/** Lo que una estrategia puede ver al decidir su jugada. */
export interface MatchView {
  /** Mis jugadas anteriores (índice 0 = jugada 1). */
  own: readonly Action[]
  /** Jugadas anteriores del rival. */
  opp: readonly Action[]
  /** Longitud de la partida, conocida por las estrategias (como en el torneo de 1980). */
  matchLength: number
  /** Generador aleatorio propio de este jugador. */
  rng: Rng
  payoffs: Payoffs
}

/** Una estrategia en juego. Puede guardar estado interno durante la partida. */
export interface Strategy {
  decide(view: MatchView): Action
}

export type Fidelity = 'documentada' | 'reconstruida'

export interface StrategyMeta {
  id: string
  name: string
  author: string
  discipline?: string
  fidelity: Fidelity
  /** Regla en lenguaje claro, en español. */
  rule: string
  /** Supuestos y diferencias con el original. */
  notes?: string
  tournament: 'first' | 'extra'
}

export interface StrategyDef {
  meta: StrategyMeta
  /** Crea una instancia con estado nuevo para cada partida. */
  create(): Strategy
}

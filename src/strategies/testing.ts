import { AXELROD_PAYOFFS } from '../engine/payoffs'
import { createRng } from '../engine/rng'
import type { Action, StrategyDef } from '../engine/types'

/**
 * Solo para tests: enfrenta una estrategia a un rival que juega una secuencia
 * fija (si se acaba, repite su última jugada). Devuelve las jugadas de la estrategia.
 */
export function playAgainst(
  def: StrategyDef,
  opp: Action[],
  opts: { rounds?: number; matchLength?: number; seed?: number } = {},
): Action[] {
  const rounds = opts.rounds ?? opp.length
  const matchLength = opts.matchLength ?? rounds
  const rng = createRng(opts.seed ?? 1)
  const player = def.create()
  const own: Action[] = []
  const oppPlayed: Action[] = []
  for (let t = 0; t < rounds; t++) {
    own.push(player.decide({ own, opp: oppPlayed, matchLength, rng, payoffs: AXELROD_PAYOFFS }))
    oppPlayed.push(opp[Math.min(t, opp.length - 1)])
  }
  return own
}

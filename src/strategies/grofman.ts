import type { StrategyDef } from '../engine/types'

export const grofman: StrategyDef = {
  meta: { id: 'grofman', fidelity: 'documented', tournament: 'first' },
  create: () => ({
    decide: ({ own, opp, rng }) => {
      if (own.length === 0 || own[own.length - 1] === opp[opp.length - 1]) return 'C'
      return rng.chance(2 / 7) ? 'C' : 'D'
    },
  }),
}

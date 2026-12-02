import type { StrategyDef } from '../engine/types'

const P_COOPERATE = 0.9

export const joss: StrategyDef = {
  meta: { id: 'joss', fidelity: 'documented', tournament: 'first' },
  create: () => ({
    decide: ({ opp, rng }) => {
      if (opp.length === 0) return 'C'
      if (opp[opp.length - 1] === 'D') return 'D'
      return rng.chance(P_COOPERATE) ? 'C' : 'D'
    },
  }),
}

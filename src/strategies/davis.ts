import type { StrategyDef } from '../engine/types'

const ROUNDS_TO_COOPERATE = 10

export const davis: StrategyDef = {
  meta: { id: 'davis', fidelity: 'documented', tournament: 'first' },
  create: () => ({
    decide: ({ own, opp }) => {
      if (own.length < ROUNDS_TO_COOPERATE) return 'C'
      return opp.includes('D') ? 'D' : 'C'
    },
  }),
}

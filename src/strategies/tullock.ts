import type { StrategyDef } from '../engine/types'

const ROUNDS_TO_COOPERATE = 11
const WINDOW = 10

export const tullock: StrategyDef = {
  meta: { id: 'tullock', fidelity: 'reconstructed', tournament: 'first' },
  create: () => ({
    decide: ({ own, opp, rng }) => {
      if (own.length < ROUNDS_TO_COOPERATE) return 'C'
      const recent = opp.slice(-WINDOW)
      const proportion = recent.filter((m) => m === 'C').length / WINDOW
      return rng.chance(Math.max(0, proportion - 0.1)) ? 'C' : 'D'
    },
  }),
}

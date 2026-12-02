import type { StrategyDef } from '../engine/types'

export const random: StrategyDef = {
  meta: { id: 'random', fidelity: 'documented', tournament: 'first' },
  create: () => ({
    decide: ({ rng }) => (rng.chance(0.5) ? 'C' : 'D'),
  }),
}

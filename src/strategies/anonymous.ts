import type { StrategyDef } from '../engine/types'

export const anonymous: StrategyDef = {
  meta: { id: 'anonymous', fidelity: 'reconstructed', tournament: 'first' },
  create: () => ({
    decide: ({ rng }) => {
      const r = rng.uniform(0.3, 0.7)
      return rng.chance(r) ? 'C' : 'D'
    },
  }),
}

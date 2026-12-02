import type { StrategyDef } from '../engine/types'

export const grudger: StrategyDef = {
  meta: { id: 'friedman', fidelity: 'documented', tournament: 'first' },
  create: () => ({
    decide: ({ opp }) => (opp.includes('D') ? 'D' : 'C'),
  }),
}

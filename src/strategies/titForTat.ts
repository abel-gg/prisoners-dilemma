import type { StrategyDef } from '../engine/types'

export const titForTat: StrategyDef = {
  meta: { id: 'tit-for-tat', fidelity: 'documented', tournament: 'first' },
  create: () => ({
    decide: ({ opp }) => (opp.length === 0 ? 'C' : opp[opp.length - 1]),
  }),
}

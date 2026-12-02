import type { StrategyDef } from '../engine/types'

export const titForTwoTats: StrategyDef = {
  meta: { id: 'tit-for-two-tats', fidelity: 'documented', tournament: 'extra' },
  create: () => ({
    decide: ({ opp }) => {
      const n = opp.length
      return n >= 2 && opp[n - 1] === 'D' && opp[n - 2] === 'D' ? 'D' : 'C'
    },
  }),
}

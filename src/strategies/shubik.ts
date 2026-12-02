import type { StrategyDef } from '../engine/types'

export const shubik: StrategyDef = {
  meta: { id: 'shubik', fidelity: 'reconstructed', tournament: 'first' },
  create: () => {
    let retaliating = false
    let retaliationLength = 0
    let remaining = 0
    const decrement = () => {
      if (retaliating) {
        remaining--
        if (remaining === 0) retaliating = false
      }
    }
    return {
      decide: ({ own, opp }) => {
        if (opp.length === 0) return 'C'
        if (retaliating) {
          decrement()
          return 'D'
        }
        if (opp[opp.length - 1] === 'D' && own[own.length - 1] === 'C') {
          retaliating = true
          retaliationLength++
          remaining = retaliationLength
          decrement()
          return 'D'
        }
        return 'C'
      },
    }
  },
}

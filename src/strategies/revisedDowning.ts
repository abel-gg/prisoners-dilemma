import type { Action, StrategyDef } from '../engine/types'

const flip = (a: Action): Action => (a === 'C' ? 'D' : 'C')

export const revisedDowning: StrategyDef = {
  meta: { id: 'revised-downing', fidelity: 'documented', tournament: 'extra' },
  create: () => {
    let good = 1
    let bad = 0
    let nice1 = 0
    let nice2 = 0
    let totalC = 0
    let totalD = 0
    return {
      decide: ({ own, opp }) => {
        const round = own.length + 1
        if (round === 1) return 'C'
        if (round > 2) {
          const cooperated = opp[opp.length - 1] === 'C'
          if (own[own.length - 2] === 'D') {
            if (cooperated) nice2++
            totalD++
            bad = nice2 / totalD
          } else {
            if (cooperated) nice1++
            totalC++
            good = nice1 / totalC
          }
        }
        const c = 6 * good - 8 * bad - 2
        const alt = 4 * good - 5 * bad - 1
        if (c >= 0 && c >= alt) return 'C'
        if ((c >= 0 && c < alt) || alt >= 0) return flip(own[own.length - 1])
        return 'D'
      },
    }
  },
}

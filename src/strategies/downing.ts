import type { Action, StrategyDef } from '../engine/types'

const flip = (a: Action): Action => (a === 'C' ? 'D' : 'C')

export const downing: StrategyDef = {
  meta: { id: 'downing', fidelity: 'reconstructed', tournament: 'first' },
  create: () => {
    let afterC = 0 // opponent cooperations following my cooperation
    let afterD = 0 // opponent cooperations following my defection
    return {
      decide: ({ own, opp, payoffs }) => {
        const round = own.length + 1
        if (round === 1) return 'D'
        if (round === 2) {
          if (opp[opp.length - 1] === 'C') afterC++
          return 'D'
        }
        const lastOpp = opp[opp.length - 1]
        const myPrevious = own[own.length - 2]
        if (myPrevious === 'C' && lastOpp === 'C') afterC++
        if (myPrevious === 'D' && lastOpp === 'C') afterD++
        const myC = own.filter((m) => m === 'C').length
        const myD = own.length - myC
        const alpha = afterC / (myC + 1)
        const beta = afterD / Math.max(myD, 2)
        const { R, T, P, S } = payoffs
        const expectedC = alpha * R + (1 - alpha) * S
        const expectedD = beta * T + (1 - beta) * P
        if (expectedC > expectedD) return 'C'
        if (expectedC < expectedD) return 'D'
        return flip(own[own.length - 1])
      },
    }
  },
}

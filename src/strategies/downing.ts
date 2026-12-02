import type { Action, StrategyDef } from '../engine/types'

const flip = (a: Action): Action => (a === 'C' ? 'D' : 'C')

export const downing: StrategyDef = {
  meta: {
    id: 'downing',
    name: 'Downing',
    author: 'Leslie Downing',
    fidelity: 'reconstruida',
    rule: 'Trata al rival como una caja negra: estima la probabilidad de que coopere después de que ella coopere y después de que traicione, y elige en cada jugada la opción con mayor pago esperado. Empieza traicionando dos veces.',
    notes:
      'Reconstrucción de Axelrod-Python. Las dos traiciones iniciales proceden de una presentación externa, no del artículo. La forma de iniciar las estimaciones (una cooperación «fantasma» en la jugada 2) y los denominadores son supuestos de la biblioteca. Si los dos pagos esperados empatan, invierte su última jugada.',
    tournament: 'first',
  },
  create: () => {
    let afterC = 0 // veces que el rival cooperó tras una cooperación mía
    let afterD = 0 // veces que el rival cooperó tras una traición mía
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

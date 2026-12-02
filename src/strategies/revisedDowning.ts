import type { Action, StrategyDef } from '../engine/types'

const flip = (a: Action): Action => (a === 'C' ? 'D' : 'C')

export const revisedDowning: StrategyDef = {
  meta: {
    id: 'revised-downing',
    name: 'Downing revisado',
    author: 'Leslie Downing (segundo torneo)',
    fidelity: 'documentada',
    rule: 'La misma idea que Downing (estimar cómo responde el rival a la cooperación y a la traición), pero empieza cooperando y decide con umbrales fijos a partir de dos estimaciones: cuánto coopera el rival después de una cooperación suya y cuánto después de una traición.',
    notes:
      'No participó en el primer torneo. Axelrod señaló que una versión revisada de Downing que empezara cooperando habría ganado. Esta es la versión que Downing envió al segundo torneo, reconstruida por Axelrod-Python a partir del código Fortran original.',
    tournament: 'extra',
  },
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
